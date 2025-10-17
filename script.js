document.addEvent listener("DOM Content Loaded",()=>{
	const login form = document.get element by7 id("login form");
	if(login form){
		logon form.addevent listener("submit",function(e){
			e.prevent default();
			
			const name=document.get element by id ("student name "). value;
			const id = document.get element b y id("student id").value;
			const teacher= document.getelement by id ("teacher name"). value;
			const password= document.get element by id("exam password").value;
			
if(password==="exam123"){
	sessionstorage.setitem("student name ",name );
	window.location.href="exam.html";
}else{
	alert("in valid exam password!");
		}});
	}
	const exam form= document.get element by id ("exam form");
	if(examform){
		exam form.add eventlistener("submit",function(e){
			e.prevent default();
			let score=0;
			if(document.queyselector('input[name="q1"]:checked')?.value==="paris"score++;
			if(document.quertselector('input[name='q2"]:checked')?.value==="java script")
				score++;
			window.location.html=result.html?score=${score};
		});
	}
});
