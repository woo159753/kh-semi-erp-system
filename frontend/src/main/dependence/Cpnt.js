import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../../css/cpnt.css";

// 총합
export function ShowBoxNumber({ txt, length, cnt }) {
    return (
        <div className="box-length">
            <h3>{txt}</h3>
            <p><span>{length ?? 0}</span> {cnt ? cnt : " 건"}</p>
        </div>
    );
}
// 퍼센트
export function ShowBoxPercent({ txt, count, total }) {
    const percent = total > 0 ? Math.round(count / total * 100) : 0;
    return (
        <div className="box-length">
            <h3>{txt}</h3>
            <div className="percent-circle"
                style={{ background: `conic-gradient(#008B8B ${percent}%, #DCE5EC 0)` }}>
                <span>{percent}%</span>
            </div>
        </div>
    );
}
//진행도
export function Progress({ progress }) {
    return (
        <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
    );
}

//수정 삭제 버튼 컴포넌트
export function EditDeleteButton({ txt, item, id, address, editPage }) {
    const navi = useNavigate();
    return (
        <div className="edit-delete">
            <button className="edit-button" type="button" onClick={() =>
                navi(`../${editPage}/${id}`, { state: { item } })}>
                {txt} 수정
            </button>
            <button className="delete-button" type="button" onClick={(e) => {
                if (!window.confirm(`해당 ${txt}을(를) 삭제하시겠습니까?`))
                    return;
                axios.delete(`/${address}/${id}`)
                    .then(() => {
                        alert(txt + " 삭제 완료");
                        window.location.reload();
                    }).catch(err => console.log(err));
            }}>
                {txt} 삭제
            </button>
        </div>
    );
}

