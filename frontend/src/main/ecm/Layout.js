import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";

import Estore from "./preview/Estore";
import EstoreDetail from "./preview/EstoreDetail";
import { handleSubmitImg } from "../dependence/Func";
import "../../css/ecm.css";
import "../../css/layout.css";

function Layout() {
    const category = ["header", "banner", "category", "product", "review", "inquiry", "footer"];
    const [storeData, setStoreData] = useState([]); //데이터
    const [img, setImg] = useState(null); // 새로 선택한 파일
    const [previewUrl, setPreviewUrl] = useState(null);
    const [saving, setSaving] = useState(false);
    const [select, setSelect] = useState(category[0]);

    useEffect(() => {
        fetch("/store")
            .then(res => res.json())
            .then(data => setStoreData(data))
            .catch(err => console.log(err));
    }, []);
    useEffect(() => {
        if (!img) { setPreviewUrl(null); return; }
        const url = URL.createObjectURL(img);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [img]);
    const imagePath = storeData.find(s => s.l_category === select && s.l_sub === "img")?.image_path;
    const imageSrc = img ? previewUrl : (imagePath ? '/images/' + imagePath : null);

    const handleChange = (id, value) => {
        setStoreData(prev =>
            prev.map(s => s.layout_id === id ? { ...s, content_text: value } : s));
    };
    const handleShow = (id, checked) => {
        setStoreData(prev => prev.map(s => s.layout_id === id ? { ...s, show_item: checked } : s));
    };
    
    return (
        <div>
            <h1>홈페이지 레이아웃 관리</h1>
            <div className="container-top">
                <div className="select-date">
                    <label>카테고리</label>
                    <select value={select} disabled={saving} onChange={(e) => { setSelect(e.target.value); setImg(null); }}>
                        {category.map(txt => <option key={txt} value={txt}>{txt}</option>)}
                    </select>
                </div>
            </div>
            <div className="container">
                <div className="left-edit">
                    <form onSubmit={async (e) => {
                        e.preventDefault();
                        if (saving) return;
                        setSaving(true);
                        const formData = new FormData();
                        if (img) formData.append("img", img);
                        try {
                            await handleSubmitImg({
                                data: { storeData }, formData,
                                updateAdress: "updateStore", bool: false, txt: "홈페이지",
                                prepareData: (data, uploaded) => ({
                                    storeData: data.storeData.map(s =>
                                        uploaded.image_path && s.l_category === select && s.l_sub === "img"
                                            ? { ...s, image_path: uploaded.image_path } : s)
                                }),
                                onSuccess: (data) => { setStoreData(data.storeData); setImg(null); }
                            });
                        } finally { setSaving(false); }
                    }}>
                        {//업데이트 / 숨기기
                            storeData.filter(s => s.l_category === select).map(sub => {
                                if (sub.l_sub === "img")
                                    return (
                                        <div key={sub.layout_id}>
                                            <label>이미지</label>
                                            <input key={select + imagePath} disabled={saving} type="file" accept="image/*" onChange={(e) => setImg(e.target.files[0] ?? null)} />
                                            <div className="inputform">
                                                {imageSrc && <img src={imageSrc} alt="이미지" />}
                                            </div>
                                        </div>);
                                if (["title", "point", "sub"].includes(sub.l_sub))
                                    return (
                                        <div key={sub.layout_id}>
                                            <label>{sub.l_sub}</label>
                                            <input disabled={saving} type="text" value={sub.content_text ?? ""}
                                                onChange={e => handleChange(sub.layout_id, e.target.value)}
                                            />
                                        </div>);
                                if (sub.l_sub === "arr")
                                    return (
                                        <div key={sub.layout_id}>
                                            <label>항목</label>
                                            <label>
                                                <input disabled={saving} type="checkbox" checked={Boolean(sub.show_item)} onChange={e => handleShow(sub.layout_id, e.target.checked)} />
                                                표시
                                            </label>
                                            <input disabled={saving} type="text" value={sub.content_text ?? ""} onChange={e => handleChange(sub.layout_id, e.target.value)} />
                                        </div>);
                            })
                        }
                        <button disabled={saving}>{saving ? "저장 중..." : "저장"}</button>
                    </form>
                </div>
                <div className="right-preview">
                    <Routes>
                        <Route path="/" element={<Estore storeData={storeData} />} />
                        <Route path="/store/:id" element={<EstoreDetail storeData={storeData} />} />
                    </Routes>
                </div>
            </div>
        </div>
    );
}

export default Layout;