import Hero from "./components/Hero";
import SkillCard from "./components/SkillCard";
import Kartu from "./components/Kartu";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "JavaScript", level: "Dasar" },
  { nama: "UI/UX dengan Figma", level: "Dasar" },
];
// Data Hobi
const hobi = [
  "Mendengarkan musik",
  "Menggambar",
  "Menulis",
];
// DATA CITA CITA
const rencana = [
  "Menuntaskan Kelas Industri",
  "Magang di perusahaan teknologi",
  "Bekerja sesuai dengan jurusan yang dipilih",
];
// DATA JADWAL BELAJAR
const jadwal = [
  { hari: "Senin", waktu: "19.00-20.00", kegiatan: "Membaca/mengerjakan MAPEL apapun" },
  { hari: "Rabu", waktu: "19.00-21.00", kegiatan: "Merangkum" },
  { hari: "Jumat", waktu: "19.30-20.30", kegiatan: "Mengerjakan tugas praktik" }
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">

      {/* BAGIAN HERO */}
      <Hero
        nama="Nabilla Jibrilana"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      {/* TENTANG SAYA */}
      <div className="mt-10">
        <Kartu judul="Tentang Saya">
          <p className="leading-relaxed text-gray-600">
            Saya tinggal di Blitar dan senang mencoba hal baru di dunia teknologi. Saya ingin bisa membuat website yang bermanfaat untuk sekolah dan UMKM di sekitar rumah.
          </p>
        </Kartu>
      </div>
      {/* HOBI DAN CITA CITA */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">

        <Kartu judul="Hobi Saya">
          <ul className="list-disc space-y-2 pl-5 text-gray-600">
            {hobi.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Kartu>


        <Kartu judul="Cita-cita">
          <ol className="list-decimal space-y-2 pl-5 text-gray-600">
            {rencana.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>

        </Kartu>
      </div>

      {/* BAGIAN KEAHLIAN */}
      <div className="mt-6">
        <Kartu judul="Keahlian">

          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill.nama}
                nama={skill.nama}
                level={skill.level}
              />
            ))}
          </div>
        </Kartu>
      </div>

      {/* JADWAL BELAJAR */}
      <div className="mt-6">
        <Kartu judul="Jadwal Belajar">

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-utama text-white">
                <tr>
                  <th className="p-3">Hari</th>
                  <th className="p-3">Waktu</th>
                  <th className="p-3">Kegiatan</th>
                </tr>
              </thead>

              <tbody>
                {jadwal.map((item) => (
                  <tr
                    key={item.hari}
                    className="border-b border-gray-200">
                    <td className="p-3 font-semibold text-utama">
                      {item.hari}
                    </td>

                    <td className="p-3 text-gray-600">
                      {item.waktu}
                    </td>

                    <td className="p-3  font-semibold text-utama">
                      {item.kegiatan}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </Kartu>
      </div>

    </main>
  );
}