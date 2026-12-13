import React from "react";
import axios from "axios";

export function handleSubmit({ data, bool, saveAdress, updateAdress, mainPage, txt }) {
    const request = bool
        ? axios.post(`/${saveAdress}`, data)
        : axios.put(`/${updateAdress}`, data);
    request.then(res => {
        console.log("응답:", res.data);
        alert(bool ? txt + " 추가 완료" : txt + " 수정 완료");
        window.location.replace(`/main/${window.location.pathname.split("/")[2]}/${mainPage}`);
    }).catch(err => console.log("요청 오류:", err));
}
export async function handleSubmitImg({ data, formData, saveAdress, updateAdress, mainPage, bool, txt, prepareData, onSuccess }) {
    try {
        let uploaded = {};
        const fields = { img: "image_path", mainImg: "product_image", detailImg: "product_description_image" };
        const selectedFields = Object.keys(fields).filter(field => formData.has(field));
        if (selectedFields.length > 0) {
            const response = await axios.post("/uploadImg", formData);
            uploaded = response.data;
            if (selectedFields.some(field => !uploaded?.[fields[field]])) {
                throw new Error("업로드한 이미지 경로를 확인할 수 없습니다.");
            }
        }
        const savedData = prepareData
            ? prepareData(data, uploaded)
            : { ...data, ...Object.fromEntries(Object.entries(uploaded).filter(([, value]) => value != null)) };
        if (bool) await axios.post('/' + saveAdress, savedData);
        else await axios.put('/' + updateAdress, savedData);
        alert(bool ? txt + " 추가 완료" : txt + " 수정 완료");
        if (onSuccess) onSuccess(savedData);
        else window.location.replace('/main/' + window.location.pathname.split('/')[2] + '/' + mainPage);
        return true;
    } catch (err) {
        console.error("요청 오류:", err);
        alert(txt + " 저장에 실패했습니다. 이미지 파일과 서버 연결을 확인한 뒤 다시 시도해 주세요.");
        return false;
    }
}
