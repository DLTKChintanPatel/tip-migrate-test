function renderPage() {
	console.log(localStorage.getItem("offlineAudit"));
            var content = JSON.parse(localStorage.getItem("offlineAudit"));
			$('#offline').html(content);
			document.title = "offlineAudit";
		}
        window.onload=renderPage;