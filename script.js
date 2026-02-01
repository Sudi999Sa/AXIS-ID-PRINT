function generate(){
cname.innerText=icname.value;
fname.innerText=ifname.value;
acc.innerText=iacc.value;
cid.innerText=icid.value;
ifsc.innerText=iifsc.value;
aadhaar.innerText=iaadhaar.value;
address.innerText=iaddress.value;
branch.innerText=ibranch.value;
bcname.innerText=ibcname.value;
bcid.innerText=ibcid.value;
bclocation.innerText=ibclocation.value;
}
photo.onchange=()=>{
const img=document.createElement('img');
img.src=URL.createObjectURL(photo.files[0]);
img.style.width='100%';
img.style.height='100%';
photoBox.innerHTML='';
photoBox.appendChild(img);
}
