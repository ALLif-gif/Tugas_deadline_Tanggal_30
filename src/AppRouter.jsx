import {Routes, Route} from "react-router-dom";
import Login from "./Component/login";
import Dashboard from "./Component/Dashboard";
import Jadwal from "./Component/Jadwal";
import Nilai from "./Component/Nilai";
import DetailNilai from "./Component/DetailNilai";
import Profile from "./Component/Profile";

function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Login />}/>
            <Route path="/dashboard/:nama" element={<Dashboard/>}>
                <Route path="jadwal" element={<Jadwal/>}/>
                <Route path="nilai" element={<Nilai/>} />
                <Route path="profil" element={<Profile/>}/>
                <Route index element={<Jadwal/>}/>
            </Route>
            <Route path="/nilai/:matkul" element={<DetailNilai/>}/>       
        </Routes>
    );
}

export default AppRouter;
  