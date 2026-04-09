const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');
const menuBtn = document.getElementById('menuBtn');

function toggleMobleView(){
    sidebar.classList.toggle('translate-x-0');
    backdrop.classList.toggle('hidden');
    document.body.classList.toggle('overflow-hidden');
}

menuBtn.addEventListener('click', toggleMobleView);
backdrop.addEventListener('click', toggleMobleView);



// ---- drawerCloser --------------//

const drawerContainer = document.getElementById('drawerContainer');
const drawerHolder2 = document.getElementById('drawerHolder2');
const drawerHolder1 = document.getElementById('drawerHolder1');
const drawerCloser = document.getElementById('drawerCloser');

const drawerInitials = document.getElementById('drawerInitials');
const drawerName = document.getElementById('drawerName');
const drawerStatus = document.getElementById('drawerStatus');
const drawerAmount = document.getElementById('drawerAmount');
const drawerDate = document.getElementById('drawerDate');


function customerDetails(tr){
    drawerHolder2.classList.remove('translate-x-full');
    document.body.style.overflow = "hidden"
    setTimeout(()=>{
        drawerContainer.classList.remove('invisible');
        
    },10);

    //---- updateDrawer details ----//

    const initials = tr.querySelector('.js-initials').innerText;
    drawerInitials.innerText = initials;

    const name = tr.querySelector('.js-name').innerText;
    drawerName.innerText = name;

    const status = tr.querySelector('.js-status').innerText;
    drawerStatus.innerText = status;

    drawerStatus.classList = "";

    if(status.toLowerCase() === "completed"){
        drawerStatus.classList.add('text-[10px]','font-bold','bg-green-100','text-green-600', 'py-1', 'px-2', 'rounded-full');
    } else if(status.toLowerCase() === "pending"){
        drawerStatus.classList.add('text-[10px]','font-bold','bg-orange-100','text-orange-600', 'py-1', 'px-2', 'rounded-full');
    } else{
        drawerStatus.classList.add('text-[10px]','font-bold','bg-slate-100','text-slate-600', 'py-1', 'px-2', 'rounded-full');
    }

    const amount = tr.querySelector('.js-amount').innerText;
    drawerAmount.innerText = amount;

    const date = tr.querySelector('.js-date').innerText;
    drawerDate.innerText = date;
}

drawerCloser.addEventListener('click', ()=>{
    drawerHolder2.classList.add('translate-x-full');
    document.body.style.overflow = ""    
    setTimeout(()=>{
        drawerContainer.classList.add('invisible');
    },500);
})
drawerHolder1.addEventListener('click', ()=>{
    drawerHolder2.classList.add('translate-x-full');
    document.body.style.overflow = ""    
    setTimeout(()=>{
        drawerContainer.classList.add('invisible');
    },500);
})
