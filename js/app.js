const $=s=>document.querySelector(s);
const muat=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const simpan=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let laptop=muat('laptop',DATA_AWAL),cart=muat('cart',{}),pesanan=muat('pesanan',[]),user=muat('user',null),komplain=muat('komplain',[]),mutasi=muat('mutasi',[]);
const AKUN=[['admin@idzhaar.test','admin123','admin','Admin'],['budi@idzhaar.test','customer123','customer','Budi']];
const LOGO=`<svg class="logo" viewBox="0 0 32 24" aria-hidden="true" focusable="false"><rect x="3" y="1" width="26" height="17" rx="3.5" fill="var(--color-primer)"/><path d="m11 9.5 3.5 3.5 7-7" fill="none" stroke="var(--color-primer-teks)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="0" y="20.5" width="32" height="3" rx="1.5" fill="var(--color-garis-kuat)"/></svg><span>LEGION_laptop</span>`,ILU=`<img src="assets/hero.jpg" alt="Deretan laptop di atas meja">`;
const LIHAT='<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>';
const IK=n=>`<svg class="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${n==='lihat'?LIHAT:{"laptop": "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"/>", "servis": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>", "cpu": "<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\"/><rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\"/><path d=\"M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2\"/>", "menu": "<path d=\"M4 6h16\"/><path d=\"M4 12h16\"/><path d=\"M4 18h16\"/>"}[n]}</svg>`;
const WA='https://wa.me/6282285187277';
const rp=n=>'Rp '+n.toLocaleString('id-ID');
const e=t=>String(t).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
function toast(t){const x=$('#toast');x.textContent=t;x.classList.add('tampil');clearTimeout(x.t);x.t=setTimeout(()=>x.classList.remove('tampil'),2200)}
const tbl=(h,b)=>`<div class="kartu tabel-bungkus masuk-anim"><table class="tabel"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${b||'<tr><td colspan="9">Belum ada data.</td></tr>'}</table></div>`;
const btn=(a,id,t,c='lembut')=>`<button class="tombol tombol-${c} tombol-kecil" data-a="${a}" data-id="${id}">${t}</button>`;
const TROLI=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20.5 7H6"/></svg>`;
/* isi foto yang belum ada di data lama browser */
laptop.forEach(l=>{if(!l.foto){const a=DATA_AWAL.find(x=>x.id===l.id&&x.nama===l.nama);if(a&&a.foto)l.foto=a.foto}});
const kartu=(l,i)=>`<article class="kartu kartu-laptop masuk-anim" style="--i:${i}">${l.foto?`<img class="foto-laptop" src="${l.foto}" alt="${e(l.nama)}">`:`<div class="foto-laptop foto-kosong">${IK('laptop')}</div>`}<div class="kartu-laptop-badan"><div class="kartu-laptop-baris"><span class="badge badge-${l.stok<=0?'merah':l.stok<=3?'kuning':'hijau'}">${l.stok<=0?'Habis':l.stok<=3?'Sisa sedikit':'Tersedia'}</span><span>${e(l.kondisi)}</span></div><h3>${e(l.nama)}</h3><p class="kartu-laptop-spek">${e([l.cpu,l.ram,l.disk,l.gpu].filter(Boolean).join(' · '))}</p><p class="kartu-laptop-spek">${l.garansi>0?`Garansi ${l.garansi} bulan`:'Tanpa garansi'}</p><div class="kartu-laptop-kaki"><span class="kartu-laptop-harga">${rp(l.harga)}</span>${l.stok>0?`<button class="tombol-bulat" data-a="beli" data-id="${l.id}" aria-label="Masukkan ${e(l.nama)} ke keranjang">${TROLI}</button>${btn('langsung',l.id,'Pesan','primer')}`:'<span class="tombol tombol-lembut tombol-kecil" aria-disabled="true">Habis</span>'}</div></div></article>`;
let saring='';
const CHIP=[['','Semua'],['Baru','Baru'],['Bekas','Bekas'],['kuliah','Untuk kuliah'],['kerja','Untuk kerja'],['desain-gaming','Desain dan gaming']];
function hasil(){const q=($('#cari')?.value||'').toLowerCase(),u=$('#urut')?.value;
 const a=laptop.filter(l=>[l.nama,l.merek,l.cpu,l.ram,l.disk,l.gpu].join(' ').toLowerCase().includes(q)&&(!saring||l.kondisi===saring||l.kategori===saring));
 a.sort((x,y)=>u==='termurah'?x.harga-y.harga:u==='termahal'?y.harga-x.harga:y.id-x.id);
 return a.length?grid(a):'<div class="kartu kosong"><strong>Laptop tidak ditemukan</strong>Coba kata kunci lain, atau pilih saringan "Semua".</div>'}
const grid=a=>`<div class="grid-katalog">${a.map(kartu).join('')||'<p>Tidak ada laptop yang cocok.</p>'}</div>`;
const aktif=(p,i)=>{const d=new Date(p.id);d.setMonth(d.getMonth()+i.garansi);return d>new Date()};
const milik=x=>user&&(user.peran==='admin'||x.nama===user.nama);
const medan=(n,l,t,ph)=>`<div class="medan"><label class="label" for="${n}">${l}</label>${t==='password'?'<div class="sandi-bungkus">':''}<input class="input" id="${n}" name="${n}" type="${t}" placeholder="${ph}" required${n==='sandi'?' minlength="8"':''}>${t==='password'?`<button type="button" class="sandi-tombol" data-a="lihat" aria-label="Tampilkan kata sandi">${IK('lihat')}</button></div>`:''}</div>`;
const kepala=(j,sub,aksi='')=>`<div class="kepala-halaman"><div><h1>${j}</h1><p class="sub">${sub}</p></div>${aksi}</div>`;
const tabel=(h,b)=>`<div class="tabel-bungkus"><table class="tabel tabel-kartu"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${b.map(r=>`<tr>${r.map((v,i)=>`<td data-label="${h[i]}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const lencana=n=>`<span class="badge badge-${n===0?'merah':n<=3?'kuning':'hijau'}">${n===0?'Habis':n<=3?'Menipis':'Aman'}</span>`;
const kode=l=>'LP-'+String(l.id).slice(-3).padStart(3,'0');
const tabelStok=a=>a.length?tabel(['Kode','Nama laptop','Merek','Kondisi','Stok','Harga','Aksi'],a.map(l=>[kode(l),`${e(l.nama)}<span class="teks-2 teks-xs" style="display:block">${e([l.cpu,l.ram,l.disk,l.gpu].filter(Boolean).join(' · '))}</span>`,e(l.merek),l.kondisi,`<strong>${l.stok}</strong> ${lencana(l.stok)}`,rp(l.harga),`<div class="aksi-baris">${btn('ubah',l.id,'Ubah','garis')}${btn('hapus',l.id,'Hapus','garis')}</div>`])):'<div class="kosong"><strong>Tidak ada laptop yang cocok</strong>Coba ubah saringan di atas.</div>';
const formLaptop=(l)=>user?.peran!=='admin'?'':`${kepala(l?'Ubah laptop':'Tambah laptop','Isi data laptop.')}<form class="kartu masuk-anim" id="form-laptop" data-id="${l?.id||''}">${[['nama','Nama laptop'],['merek','Merek'],['cpu','Prosesor'],['ram','RAM'],['disk','Penyimpanan'],['gpu','Kartu grafis'],['harga','Harga'],['stok','Stok'],['garansi','Garansi (bulan)']].map(([n,t],i)=>`<div class="medan"><label class="label" for="f-${n}">${t}</label><input class="input" id="f-${n}" name="${n}" ${i>5?'type="number" min="0" required':n==='nama'?'required':''} value="${l?e(l[n]):''}"></div>`).join('')}<div class="medan"><label class="label" for="f-kondisi">Kondisi</label><select class="input" id="f-kondisi" name="kondisi">${['Baru','Bekas'].map(k=>`<option${l?.kondisi===k?' selected':''}>${k}</option>`).join('')}</select></div><div class="medan"><label class="label" for="f-kategori">Kategori</label><select class="input" id="f-kategori" name="kategori">${[['kuliah','Untuk kuliah'],['kerja','Untuk kerja'],['desain-gaming','Desain dan gaming']].map(([v,t])=>`<option value="${v}"${l?.kategori===v?' selected':''}>${t}</option>`).join('')}</select></div><div class="medan"><label class="label" for="f-foto">Foto (JPG, PNG, WebP)</label><input class="input" id="f-foto" type="file" accept="image/jpeg,image/png,image/webp"><img id="pratinjau" class="foto-laptop" alt="Pratinjau foto" style="max-width:240px;margin-top:8px" ${l?.foto?`src="${l.foto}"`:'hidden'}></div><button class="tombol tombol-primer">Simpan</button> <a class="tombol tombol-garis" href="#/stok">Batal</a></form>`;
function catat(l,jenis,jml,ket){mutasi.unshift({id:Date.now(),nama:l.nama,jenis,jml,ket,sisa:l.stok})}
let periode='harian';
const statistik=a=>`<div class="grid-stat">${a.map(([l,v],i)=>`<div class="kartu stat masuk-anim" style="--i:${i}"><div class="stat-label">${l}</div><div class="stat-nilai">${v}</div></div>`).join('')}</div>`;
function laporan(){const n=new Date(),awal=new Date(n.getFullYear(),n.getMonth(),periode==='bulanan'?1:n.getDate()-(periode==='mingguan'?6:0));
 const a=pesanan.filter(p=>p.id>=awal),laku={};a.forEach(p=>(p.item||[]).forEach(i=>laku[i.nama]=(laku[i.nama]||0)+i.jml));
 const top=Object.entries(laku).sort((x,y)=>y[1]-x[1]).slice(0,5);
 return`${statistik([['Omzet',rp(a.reduce((t,p)=>t+p.total,0))],['Jumlah transaksi',a.length],['Unit terjual',Object.values(laku).reduce((t,v)=>t+v,0)]])}<section class="kartu masuk-anim"><h2 class="kartu-judul">Laptop terlaris</h2>${top.map(([nm,j])=>`<p>${e(nm)} (${j} unit)</p><div class="batang" style="width:${j/top[0][1]*100}%"></div>`).join('')||'<p class="teks-2">Belum ada penjualan.</p>'}</section><section class="kartu masuk-anim"><h2 class="kartu-judul">Rincian</h2>${a.length?tabel(['No. nota','Tanggal','Pembeli','Barang','Total'],a.map(p=>['IC'+p.id,p.tgl,e(p.nama),e(p.barang),rp(p.total)])):'<p class="teks-2">Belum ada transaksi.</p>'}</section>`}
const H={
laporan:()=>user?.peran!=='admin'?'':`${kepala('Laporan','Penjualan per periode.','<button class="tombol tombol-primer" data-a="cetak">Cetak</button>')}<nav class="chips">${[['harian','Harian'],['mingguan','7 hari'],['bulanan','Bulan ini']].map(([v,t])=>`<button class="chip" data-a="periode" data-v="${v}" aria-current="${v===periode}">${t}</button>`).join('')}</nav>${laporan()}`,
mutasi:()=>user?.peran!=='admin'?'':`${kepala('Barang Masuk/Keluar','Catat perubahan stok.')}<form class="kartu masuk-anim" id="mutasi"><select class="input" name="laptop" aria-label="Laptop">${laptop.map(l=>`<option value="${l.id}">${e(l.nama)} (stok ${l.stok})</option>`).join('')}</select><select class="input" name="jenis" aria-label="Jenis"><option>Masuk</option><option>Keluar</option></select><input class="input" name="jml" type="number" min="1" step="1" placeholder="Jumlah" required><input class="input" name="ket" placeholder="Keterangan"><button class="tombol tombol-primer">Simpan</button></form><section class="kartu masuk-anim">${mutasi.length?tabel(['Waktu','Laptop','Jenis','Jumlah','Sisa stok','Keterangan'],mutasi.map(m=>[new Date(m.id).toLocaleString('id-ID'),e(m.nama),m.jenis,m.jml,m.sisa,e(m.ket||'-')])):'<p class="teks-2">Belum ada catatan.</p>'}</section>`,
beranda:()=>{if(user?.peran!=='customer')return H.masuk();const a=pesanan.filter(milik);
 return`${kepala('Dashboard','Halo, '+e(user.nama)+'.','<a class="tombol tombol-primer" href="#/katalog">Lihat katalog</a>')}${statistik([['Pesanan',a.length],['Diproses',a.filter(p=>p.status!=='Selesai').length],['Komplain terbuka',komplain.filter(k=>milik(k)&&!k.balasan).length]])}<section class="kartu masuk-anim"><h2 class="kartu-judul">Pesanan terakhir</h2>${a.length?tabel(['No. nota','Barang','Total','Status'],a.slice(0,5).map(p=>['IC'+p.id,e(p.barang),rp(p.total),p.status])):'<p class="teks-2">Belum ada pesanan.</p>'}<a class="tautan-lain" href="#/pesanan">Lihat semua</a></section>`},
nota:()=>{const p=pesanan.find(x=>x.id===+muat('nota',0));return p&&milik(p)&&p.item?`<div class="kartu masuk-anim" id="nota"><h2>LEGION_laptop</h2><p>Nota IC${p.id}<br>${p.tgl}, ${e(p.nama)}</p><table class="tabel">${p.item.map(i=>`<tr><td>${e(i.nama)} x${i.jml}<br><small>Garansi ${i.garansi} bulan</small></td><td>${rp(i.harga*i.jml)}</td></tr>`).join('')}</table><h3>Total ${rp(p.total)}</h3></div>${btn('cetak',0,'Cetak / simpan PDF','primer')}`:'<p>Nota tidak ditemukan.</p>'},
komplain:()=>{if(!user)return H.masuk();
 const opsi=pesanan.filter(p=>p.nama===user.nama).flatMap(p=>(p.item||[]).filter(i=>aktif(p,i)).map(i=>`<option>${e(i.nama)} (IC${p.id})</option>`)).join('');
 const form=user.peran==='admin'?'':opsi?`<form class="kartu" id="kirim"><select class="input" name="barang" aria-label="Barang">${opsi}</select> <input class="input" name="isi" placeholder="Jelaskan kerusakannya" required> <button class="tombol tombol-primer">Kirim komplain</button></form>`:'<p>Belum ada barang bergaransi aktif.</p>';
 return`<h1>Komplain garansi</h1>${form}${komplain.filter(milik).map(k=>`<div class="kartu masuk-anim"><b>${e(k.barang)}</b><p>${e(k.nama)}: ${e(k.isi)}</p>${k.balasan?`<p>Admin: ${e(k.balasan)}</p>`:user.peran==='admin'?`<form class="balas" data-id="${k.id}"><input class="input" name="balasan" placeholder="Tulis balasan" required> <button class="tombol tombol-primer tombol-kecil">Balas</button></form>`:'<span class="badge badge-kuning">Menunggu balasan</span>'}</div>`).join('')||'<div class="kartu kosong"><strong>Belum ada komplain</strong></div>'}`},
'':()=>`
    <section class="hero" aria-labelledby="judul-hero">
        <div>
            <span class="label-kecil">Toko laptop terpercaya</span>
            <h1 id="judul-hero">Laptop yang pas untuk kuliah dan kerja, tanpa bikin kantong bolong.</h1>
            <p>LEGION_laptop menyediakan laptop pilihan, servis, dan upgrade. Konsultasi dulu, pilih sesuai kebutuhan dan anggaranmu.</p>
            <div class="hero-aksi">
                <a class="tombol tombol-primer" href="${WA}" rel="noopener">Tanya via WhatsApp</a>
                <a class="tombol tombol-garis" href="#" data-ke="produk">Lihat laptop</a>
            </div>
        </div>
        <div class="hero-gambar">${ILU}</div>
    </section>

    <section class="bagian" id="produk"><h2>Laptop pilihan</h2><p class="bagian-sub">Stok dan harga mengikuti data toko. <a href="#/katalog">Lihat semua laptop</a>.</p>${grid(['kuliah','kerja','desain-gaming'].map(k=>[...laptop].reverse().find(l=>l.kategori===k&&l.stok)).filter(Boolean))}</section>
<section class="bagian" id="layanan" aria-labelledby="judul-layanan">
        <h2 id="judul-layanan">Layanan</h2>
        <div class="grid-layanan" style="margin-top: var(--ruang-4)">
            <div class="kartu layanan">
                ${IK('laptop')}
                <h3>Jual laptop</h3>
                <p>Laptop baru dan bekas berkualitas, dicek sebelum sampai ke tanganmu.</p>
            </div>
            <div class="kartu layanan">
                ${IK('servis')}
                <h3>Servis</h3>
                <p>Layar, baterai, keyboard, sampai laptop yang lambat atau mati total.</p>
            </div>
            <div class="kartu layanan">
                ${IK('cpu')}
                <h3>Upgrade RAM dan SSD</h3>
                <p>Bikin laptop lama terasa cepat lagi tanpa harus beli baru.</p>
            </div>
        </div>
    </section>

    <section class="bagian" id="kenapa" aria-labelledby="judul-kenapa">
        <div class="kartu alasan">
            <h2 id="judul-kenapa">Kenapa beli di LEGION_laptop</h2>
            <div class="alasan-daftar">
                <div>
                    <h3>Konsultasi jujur</h3>
                    <p>Kami arahkan ke laptop yang benar-benar kamu butuhkan, bukan yang paling mahal.</p>
                </div>
                <div>
                    <h3>Garansi toko</h3>
                    <p>Garansi berlaku untuk kerusakan hardware, di luar kerusakan akibat jatuh atau cairan. Masa garansi tertera di setiap laptop.</p>
                </div>
                <div>
                    <h3>Servis di tempat</h3>
                    <p>Beli, servis, dan upgrade di satu toko, jadi tidak perlu bolak-balik.</p>
                </div>
            </div>
        </div>
    </section>

    <section class="bagian" id="kontak" aria-labelledby="judul-kontak">
        <div class="cta">
            <div>
                <h2 id="judul-kontak">Bingung pilih laptop? Tanya dulu, gratis.</h2>
                <p>Panam No. 12, Pekanbaru<br>Buka Senin sampai Sabtu, 09.00 sampai 17.00</p>
            </div>
            <div class="baris">
                <a class="tombol tombol-putih" rel="noopener" href="${WA}">WhatsApp 082285187277</a>
                <a class="tombol tombol-putih" rel="noopener" target="_blank" href="https://www.facebook.com/share/1Q3ev8GBKr/">Facebook<span class="sr-only"> (tab baru)</span></a>
            </div>
        </div>
    </section>
`,
katalog:()=>{return`${kepala('Katalog','Pilih laptop sesuai kebutuhan dan anggaranmu.')}<div class="alat-saring dua"><input class="input" type="search" id="cari" placeholder="Cari laptop, merek, atau spesifikasi" aria-label="Cari laptop"><select class="input" id="urut" aria-label="Urutkan"><option value="terbaru">Urutkan: terbaru</option><option value="termurah">Harga termurah</option><option value="termahal">Harga termahal</option></select></div><nav class="chips">${CHIP.map(([v,t])=>`<button class="chip" data-a="chip" data-v="${v}" aria-current="${v===saring}">${t}</button>`).join('')}</nav><div id="hasil">${hasil()}</div>`},
tanya:()=>`<h1>Tanya Jawab</h1>${[['Apakah ada garansi?','Ada. Masa garansi tertulis di tiap laptop.'],['Bagaimana cara pesan?','Masuk sebagai customer, isi keranjang, lalu buat pesanan.'],['Jam buka?','Senin sampai Sabtu, 09.00 sampai 17.00.']].map(([q,a],i)=>`<details class="kartu faq masuk-anim" style="--i:${i}"><summary>${q}</summary><p>${a}</p></details>`).join('')}`,
masuk:()=>`<h2>Masuk</h2><p class="sub">Pilih peran lalu isi akun kamu.</p><form id="login"><div class="segmen" role="radiogroup" aria-label="Peran"><input type="radio" name="peran" id="peran-admin" value="admin" checked><label for="peran-admin">Admin</label><input type="radio" name="peran" id="peran-customer" value="customer"><label for="peran-customer">Customer</label></div>${medan('email','Email','email','nama@email.com')}${medan('sandi','Kata sandi','password','Kata sandi')}<button class="tombol tombol-primer tombol-penuh">Masuk</button></form><p class="masuk-alt">Customer baru? <a href="#/daftar">Buat akun</a></p><div class="masuk-demo"><p id="demo"><strong>Akun contoh admin:</strong> admin@idzhaar.test, kata sandi admin123</p></div>`,
daftar:()=>`<h2>Buat akun</h2><p class="sub">Khusus customer.</p><form id="daftar">${medan('nama','Nama','text','Nama lengkap')}${medan('email','Email','email','nama@email.com')}${medan('sandi','Kata sandi','password','Minimal 8 karakter')}<button class="tombol tombol-primer tombol-penuh">Daftar</button></form><p class="masuk-alt">Sudah punya akun? <a href="#/masuk">Masuk</a></p>`,
keranjang:()=>{const a=laptop.filter(l=>cart[l.id]);return`<h1>Keranjang</h1>${tbl(['Laptop','Jumlah','Subtotal',''],a.map(l=>`<tr><td>${e(l.nama)}</td><td>${cart[l.id]}</td><td>${rp(l.harga*cart[l.id])}</td><td>${btn('buang',l.id,'Hapus','bahaya')}</td></tr>`).join(''))}${a.length?`<h3>Total ${rp(a.reduce((s,l)=>s+l.harga*cart[l.id],0))}</h3>${btn('pesan',0,'Buat pesanan','primer')}`:''}`},
pesanan:()=>{if(!user)return H.masuk();const adm=user.peran==='admin',a=pesanan.filter(milik);
 return`${kepala(adm?'Penjualan':'Pesanan',adm?'Semua pesanan pelanggan.':'Riwayat pesananmu.')}<section class="kartu masuk-anim">${a.length?tabel(['No. nota','Tanggal','Pembeli','Barang','Total','Status','Aksi'],a.map(p=>['IC'+p.id,p.tgl,e(p.nama),e(p.barang),rp(p.total),`<span class="badge badge-${p.status==='Selesai'?'hijau':'kuning'}">${p.status}</span>`,`<div class="aksi-baris">${btn('nota',p.id,'Nota','garis')}${adm&&p.status!=='Selesai'?btn('selesai',p.id,'Selesaikan'):''}</div>`])):'<div class="kosong"><strong>Belum ada pesanan</strong></div>'}</section>`},
stok:()=>user?.peran!=='admin'?H.masuk():`${kepala('Data Stok','Kelola laptop yang dijual.','<a class="tombol tombol-primer" href="#/tambah">Tambah laptop</a>')}<section class="kartu masuk-anim"><div class="alat-saring"><input class="input" type="search" id="q" placeholder="Cari nama atau kode laptop" aria-label="Cari"><select class="input" id="kondisi" aria-label="Kondisi"><option value="">Semua kondisi</option><option>Baru</option><option>Bekas</option></select><select class="input" id="level" aria-label="Status stok"><option value="">Semua stok</option><option value="aman">Aman</option><option value="menipis">Menipis</option><option value="habis">Habis</option></select></div><div id="daftar-stok">${tabelStok(laptop)}</div></section>`,
dashboard:()=>{const tipis=laptop.filter(l=>l.stok<=3).sort((a,b)=>a.stok-b.stok),hari=new Date().toDateString();
 const stat=[['Total unit di stok',laptop.reduce((a,l)=>a+l.stok,0)],['Penjualan hari ini',rp(pesanan.filter(p=>new Date(p.id).toDateString()===hari).reduce((a,p)=>a+p.total,0))],['Stok menipis',tipis.length],['Komplain terbuka',komplain.filter(k=>!k.balasan).length]];
 const kotak=(j,h,b,u)=>`<section class="kartu masuk-anim"><h2 class="kartu-judul">${j}</h2>${b.length?tabel(h,b):'<p class="teks-2">Belum ada data.</p>'}<a class="tautan-lain" href="#/${u}">Lihat semua</a></section>`;
 return`${kepala('Dashboard','Ringkasan toko hari ini.')}<div class="grid-stat">${stat.map(([l,v],i)=>`<div class="kartu stat masuk-anim" style="--i:${i}"><div class="stat-label">${l}</div><div class="stat-nilai">${v}</div></div>`).join('')}</div><div class="grid-2" style="margin-top:var(--ruang-4)">${kotak('Stok menipis',['Laptop','Kondisi','Sisa'],tipis.slice(0,5).map(l=>[e(l.nama),l.kondisi,lencana(l.stok)]),'stok')}${kotak('Komplain terbaru',['Pelanggan','Masalah','Status'],komplain.slice(0,5).map(k=>[e(k.nama),e(k.isi.slice(0,34)),k.balasan?'Dibalas':'Baru']),'komplain')}</div><div style="margin-top:var(--ruang-4)">${kotak('Penjualan terakhir',['No. nota','Pelanggan','Laptop','Total','Status'],pesanan.slice(0,5).map(p=>['IC'+p.id,e(p.nama),e(p.barang),rp(p.total),p.status]),'pesanan')}</div>`},
tambah:()=>formLaptop(),
ubah:()=>formLaptop(laptop.find(l=>l.id===muat('ubah',0)))
};
function tampil(){
 const h=location.hash.slice(2),isi=(H[h]||H[''])(),n=Object.values(cart).reduce((a,b)=>a+b,0);
 const link=(u,t,c='')=>`<a class="${c}" href="#/${u}"${u===h?' aria-current="page"':''}>${t}</a>`;
 const merek=(c='')=>`<a class="merek ${c}" href="#/">${LOGO}</a>`;
 if(h==='masuk'||h==='daftar'||(!user&&['dashboard','stok','komplain','tambah','ubah','mutasi','laporan','beranda','pesanan'].includes(h))){
  $('#app').innerHTML=`<div class="masuk"><section class="masuk-sisi">${merek()}<div><h1>Kelola stok dan pesanan laptop dalam satu tempat.</h1><p>Admin mengatur stok dan penjualan. Pelanggan memilih laptop, memantau pesanan, dan mengirim komplain.</p></div><div class="masuk-gambar">${ILU}</div></section><main class="masuk-form-bungkus"><div class="masuk-form">${h==='daftar'?H.daftar():H.masuk()}</div></main></div>`;document.body.className=''}
 else if(user&&h){
  const m=user.peran==='admin'?[['dashboard','Dashboard'],['stok','Data Stok'],['pesanan','Penjualan'],['mutasi','Barang Masuk/Keluar'],['laporan','Laporan'],['komplain','Komplain']]:[['beranda','Dashboard'],['katalog','Katalog'],['pesanan','Pesanan'],['komplain','Komplain'],['tanya','Tanya Jawab']];
  document.body.className='';
  $('#app').innerHTML=`${user.peran==='customer'&&h!=='keranjang'?`<a class="keranjang-bulat" href="#/keranjang" aria-label="Buka keranjang, ${n} unit">${TROLI}${n?`<span class="keranjang-bulat-jumlah">${n}</span>`:''}</a>`:''}<div class="shell"><header class="topbar">${merek()}<button class="menu-tombol" data-a="menu">${IK('menu')}<span>Menu</span></button></header><aside class="sisi">${merek('sisi-merek')}<p class="sisi-peran">${user.peran==='admin'?'Admin':'Customer'}</p><nav><ul class="sisi-menu">${m.map(([u,t])=>`<li>${link(u,t,'sisi-link')}</li>`).join('')}</ul></nav><div class="sisi-keluar"><p class="sisi-user">${e(user.nama)}</p><button class="sisi-link" data-a="keluar">Keluar</button></div></aside><main class="utama"><div class="utama-isi" id="isi">${isi}</div></main></div>`}
 else{
  document.body.className='publik';
  const nav=h?link('katalog','Katalog')+link('tanya','Tanya Jawab'):['produk:Produk','layanan:Layanan','kenapa:Kenapa Kami'].map(x=>{const[i,t]=x.split(':');return`<a href="#" data-ke="${i}">${t}</a>`}).join('')+link('tanya','Tanya Jawab');
  $('#app').innerHTML=`<header class="nav-publik"><div class="nav-isi">${merek()}<nav class="nav-link-grup">${nav}</nav><div class="nav-aksi">${link(user?(user.peran==='admin'?'dashboard':'beranda'):'masuk',user?'Dashboard':'Masuk','nav-masuk')}<a class="tombol tombol-primer tombol-kecil" href="${WA}">Hubungi Kami</a></div></div></header><main>${h?`<div class="bagian" id="isi">${isi}</div>`:isi}</main><footer class="footer-publik"><div class="footer-isi"><span>© 2026 LEGION_laptop</span><span>Jual laptop · Servis · Upgrade</span></div></footer>`}
}
const ubah=()=>{if(!simpan('laptop',laptop))toast('Penyimpanan penuh, foto belum tersimpan permanen');simpan('cart',cart);simpan('pesanan',pesanan);simpan('user',user);simpan('komplain',komplain);simpan('mutasi',mutasi);const q=$('#cari')?.value,u=$('#urut')?.value;tampil();
 if($('#cari')&&q!==undefined){$('#cari').value=q;$('#urut').value=u;$('#hasil').innerHTML=hasil()}};
addEventListener('click',ev=>{
 const k=ev.target.closest('[data-ke]');if(k){ev.preventDefault();return document.getElementById(k.dataset.ke).scrollIntoView({behavior:'smooth'})}
 const b=ev.target.closest('[data-a]');if(!b)return;
 const a=b.dataset.a,id=+b.dataset.id,l=laptop.find(x=>x.id===id);
 if(a==='beli'){if((cart[id]||0)>=l.stok)return toast('Stok tidak cukup');cart[id]=(cart[id]||0)+1;toast(l.nama+' masuk keranjang')}
 if(a==='chip'){saring=b.dataset.v;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-current',c===b));$('#hasil').innerHTML=hasil();return}
 if(a==='langsung'){cart[id]=cart[id]||1;location.hash='#/keranjang'}
 if(a==='periode'){periode=b.dataset.v;return tampil()}
 if(a==='buang')delete cart[id];
 if(a==='pesan'){
  if(user?.peran!=='customer'){location.hash='#/masuk';return toast('Masuk sebagai customer dulu')}
  const it=laptop.filter(x=>cart[x.id]);
  if(it.some(x=>x.stok<cart[x.id]))return toast('Stok berubah, periksa keranjang');
  pesanan.unshift({id:Date.now(),item:it.map(x=>({nama:x.nama,jml:cart[x.id],harga:x.harga,garansi:x.garansi})),tgl:new Date().toLocaleDateString('id-ID'),nama:user.nama,barang:it.map(x=>`${x.nama} x${cart[x.id]}`).join(', '),total:it.reduce((s,x)=>s+x.harga*cart[x.id],0),status:'Diproses'});
  it.forEach(x=>{x.stok-=cart[x.id];catat(x,'Keluar',cart[x.id],'Pesanan '+user.nama)});cart={};toast('Pesanan dibuat');location.hash='#/pesanan'}
 if(a==='nota'){simpan('nota',id);location.hash='#/nota'}
 if(a==='lihat'){const x=b.previousElementSibling;x.type=x.type==='password'?'text':'password';return}
 if(a==='menu')return $('.sisi').classList.toggle('terbuka');
 if(a==='cetak')return print();
 if(a==='selesai')pesanan.find(p=>p.id===id).status='Selesai';
 if(a==='plus')l.stok++;
 if(a==='minus'&&l.stok)l.stok--;
 if(a==='ubah'){simpan('ubah',id);location.hash='#/ubah'}
 if(a==='hapus'){if(!confirm(l.nama+' akan dihapus. Lanjutkan?'))return;laptop=laptop.filter(x=>x.id!==id);delete cart[id]}
 if(a==='keluar'){user=null;location.hash='#/'}
 ubah();
});
addEventListener('submit',ev=>{
 ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));
 if(ev.target.id==='login'){
  const u=[...AKUN,...muat('akun',[])].find(x=>x[0]===f.email&&x[1]===f.sandi&&x[2]===f.peran);
  if(!u)return toast('Email atau kata sandi tidak cocok');
  user={peran:u[2],nama:u[3]};location.hash=u[2]==='admin'?'#/dashboard':'#/beranda';toast('Halo, '+u[3])
 }else if(ev.target.id==='daftar'){
  const semua=muat('akun',[]);
  if([...AKUN,...semua].some(x=>x[0]===f.email||x[3].toLowerCase()===f.nama.toLowerCase()))return toast('Email atau nama sudah dipakai');
  simpan('akun',[...semua,[f.email,f.sandi,'customer',f.nama]]);user={peran:'customer',nama:f.nama};location.hash='#/katalog';toast('Akun dibuat')}
 else if(ev.target.id==='kirim'){komplain.unshift({id:Date.now(),nama:user.nama,barang:f.barang,isi:f.isi});toast('Komplain terkirim')}
 else if(ev.target.className==='balas'){komplain.find(k=>k.id===+ev.target.dataset.id).balasan=f.balasan;toast('Balasan terkirim')}
 else if(ev.target.id==='mutasi'){
  const l=laptop.find(x=>x.id===+f.laptop),j=+f.jml;
  if(f.jenis==='Keluar'&&j>l.stok)return toast('Stok tidak cukup');
  l.stok+=f.jenis==='Masuk'?j:-j;catat(l,f.jenis,j,f.ket);toast('Stok diperbarui')}
 else if(ev.target.id==='form-laptop'){
  const foto=$('#pratinjau').getAttribute('src');
  const d={...f,...(foto&&{foto}),harga:+f.harga,stok:+f.stok,garansi:+f.garansi},l=laptop.find(x=>x.id===+ev.target.dataset.id);
  l?Object.assign(l,d):laptop.push({id:Math.max(0,...laptop.map(x=>x.id))+1,kategori:'kuliah',...d});
  location.hash='#/stok';toast('Laptop disimpan')}
 ubah();
});
addEventListener('input',ev=>{if(['cari','urut'].includes(ev.target.id))$('#hasil').innerHTML=hasil()});
addEventListener('hashchange',tampil);tampil();
addEventListener('change',ev=>{if(ev.target.name!=='peran')return;const a=ev.target.value,x=AKUN.find(x=>x[2]===a);$('#demo').innerHTML=`<strong>Akun contoh ${a}:</strong> ${x[0]}, kata sandi ${x[1]}`});
addEventListener('input',ev=>{if(!['q','kondisi','level'].includes(ev.target.id)||!$('#daftar-stok'))return;const q=$('#q').value.toLowerCase(),k=$('#kondisi').value,v=$('#level').value;$('#daftar-stok').innerHTML=tabelStok(laptop.filter(l=>(l.nama+' '+kode(l)).toLowerCase().includes(q)&&(!k||l.kondisi===k)&&(!v||(v==='habis'?l.stok===0:v==='menipis'?l.stok>0&&l.stok<=3:l.stok>3))))});
// perkecil foto sebelum disimpan
addEventListener('change',ev=>{if(ev.target.id!=='f-foto'||!ev.target.files[0])return;const img=new Image(),url=URL.createObjectURL(ev.target.files[0]);
 img.onload=()=>{const k=Math.min(1,640/img.width),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);const p=$('#pratinjau');p.src=c.toDataURL('image/jpeg',.8);p.hidden=false;URL.revokeObjectURL(url)};
 img.onerror=()=>toast('File itu bukan gambar');img.src=url});
