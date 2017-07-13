function renderPage() {

            var content = JSON.parse(localStorage.getItem("offlineAudit"));
            console.log(content);
			$('#offline').html(content);
			document.title = "offlineAudit";
		}
        window.onload=renderPage;