import axios from "axios";

//프로젝트
export const project_status_arr = ["전체", "진행중", "대기", "완료", "보류"];
export const task_priority_arr = ["높음", "보통", "낮음"];

//일정 관리
export const colorCategory = [
    { col: "#8B83BE", ctgr: "요청 마감일" },
    { col: "SteelBlue", ctgr: "프로젝트" },
    { col: "darkCyan", ctgr: "업무" },
    { col: "#6BAA91", ctgr: "기타 일정" }
];

//고객관리
export const request_status_arr = ["전체", "대기", "진행", "완료"];
export const inq_status_arr = ["전체", "미정", "대기", "완료", "보관"];
export const inq_channel_arr = ["전화", "방문·상담", "이커머스"];

//품질 관리
export const def_severity_arr = ["낮음", "보통", "높음"];
export const def_status_arr = ["완료", "접수", "수정중", "확인중"];
export const res_outcome_arr = ["성공", "실패", "보류"];

//이커머스
export const ecm_category_arr = ["전체", "소개형", "홍보형", "포트폴리오형", "쇼핑몰형", "기타"];
export const order_status_arr = ["전체", "미결제", "결제완료", "결제취소", "프로젝트 생성", "프로젝트 완료"];

//인적 자원 관리
export const hrm_position_arr = ["전체", "부장", "과장", "대리", "사원"];
export const hrm_status_arr = ["전체", "재직", "휴직", "퇴사"];
export const hrm_attendence_arr = ["전체", "정상", "지각", "조퇴", "결근"];
export const hrm_dept_arr = async () => {
    const res = await axios.get("/departments");
    return ["전체", ...new Set(res.data.map(d => d.department_name))];
}; //부서 테이블 조회해서 배열 가져오기