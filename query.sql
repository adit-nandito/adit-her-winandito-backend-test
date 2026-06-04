select m.id, m.name, pendt.status as "pendidikan_terakhir", m.time_create, pendt.time_create as "time_update" 
from murid m join (select p.id_murid, p.status, p.time_create from pendidikan p ORDER BY p.time_create DESC GROUP BY p.id_murid) pendt 
on pendt.id_murid = m.id