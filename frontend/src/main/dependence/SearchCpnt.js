import { useEffect, useState } from "react";
import { useFetch } from "./CustomHook";

//사원 검색
export function SearchMember({ setState }) {
    const [searchName, setSearchName] = useState(""); //검색할 이름
    const [searchResults] = useFetch("/searchMember");//검색 결과
    return (
        <div>
            <div className="input-data">
                <input type="search" name="searchName" placeholder="이름 검색" value={searchName} onChange={(e) => setSearchName(e.target.value)} autoComplete="off" />
            </div>
            <div>
                {
                    searchName.trim() !== "" && searchResults.filter(empl => empl.name.includes(searchName.trim())).map(item => (
                        <li key={item.employee_id}>
                            {item.employee_id} : {item.name}
                            <button type="button" onClick={() => setState(item)}>추가</button>
                        </li>
                    ))
                }
            </div>
        </div>
    );
}
//프로젝트 검색
export function SearchProject({ setState }) {
    const [searchResults] = useFetch("/projects"); //검색 결과
    useEffect(() => {if (searchResults.length > 0) setState(searchResults[0])}, [searchResults]);
    return (
        <div className="inputform">
            <label>프로젝트 선택</label>
            <div className="input-data">
                <select onChange={(e) => setState(searchResults.find(p => p.project_id == e.target.value))}>
                    {searchResults.map(p => (
                        <option key={p.project_id} value={p.project_id}>
                            {p.project_name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
//테스트 검색
export function SearchTest({ setState }) {
    const [searchResults] = useFetch("/qatest"); //검색 결과
    useEffect(() => {if (searchResults.length > 0) setState(searchResults[0])}, [searchResults]);
    return (
        <div className="inputform">
            <label>테스트 선택</label>
            <div className="input-data">
                <select onChange={(e) => setState(searchResults.find(t => t.test_id == e.target.value))}>
                    {searchResults.map(item => (
                        <option key={item.test_id} value={item.test_id}>
                            {item.title}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
//고객 검색
export function SearchCustomer({ setState }) {
    const [search, setSearch] = useState(""); //검색할 이름 or 전화번호
    const [searchResults] = useFetch("/customerlist");
    return (
        <div>
            <div className="input-data">
                <input type="search" name="searchName" placeholder="고객 검색" value={search} onChange={(e) => setSearch(e.target.value)} autoComplete="off" />
            </div>
            <div>
                {search.trim() !== "" && searchResults.filter(c => c.customer_name?.includes(search.trim()) || c.customer_phone?.includes(search.trim())).map(item => (
                    <li key={item.customer_id}>
                        {item.customer_id} : {item.customer_name}
                        <button type="button" onClick={() => setState(item)}>추가</button>
                    </li>
                ))}
            </div>
        </div>
    );
}

export function SearchBox({ value, onChange, placeholder }) {
    return (
        <input
            type="search"
            aria-label={placeholder}
            placeholder={placeholder}
            value={value}
            onChange={e => onChange(e.target.value)}
        />
    );
}