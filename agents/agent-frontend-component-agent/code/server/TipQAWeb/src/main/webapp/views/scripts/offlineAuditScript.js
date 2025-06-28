let indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || {READ_WRITE: "readwrite"}; 
window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;


let openType =indexedDB.open("offlineAudit",1);
let tableRow = null;
let criteriaList = [];

openType.onsuccess = function(e){
    let db = e.target.result;
    let tx = db.transaction("offlineAudit", "readwrite");
    let store = tx.objectStore("offlineAudit");

    let request = store.getAll();
    request.onsuccess = function(e){
        let amsn = request.result;
        for(let i=0;i<amsn.length;i++){
            $('#amsn').append('<option>' + amsn[i] + '</option>');
        }
    }
}

$('.form-control.update-view').on('change', function(){
    let selected = $(this).find("option:selected").val();
    if(tableRow != null){
        saveCriteriaRow(tableRow);
    }
    tableRow = null;
    $('#selectAudit').hide();
    openCriteria();
    openIdentification();
    openAuditRemarks();
});


$("#criteriaTable").on('click', '.clickable-row',function(e){
    $(this).addClass('active').siblings().removeClass('active');
    let target = e.currentTarget.id;
    if(tableRow != null){
        saveCriteriaRowInList(tableRow);
    }
    fillMemoText(target);
    tableRow = target;
});

function fillMemoText(id){    
    $('#criteriaInstructions').html("");
    $('#criteriaResults').val("");
    $('#criteriaInstructions').html(criteriaList[id].memo.instructionText);
    $('#criteriaResults').val(criteriaList[id].memo.resultText);
}

function isNull(record)
{
    if (record == null){
        return " ";
    }
    else{                           
        return record;
    }
    
}

function cancelAudit(){
    amsn = $('#amsn').val()
    if(amsn != "Select Sequence Number"){
        console.log("cancelling");
        tableRow = null;
        openCriteria();
        openIdentification();
        openAuditRemarks();
    }
}

function saveAudit(){
    amsn = $('#amsn').val()
    if(amsn != "Select Sequence Number"){
        $("#saveButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
        let open = indexedDB.open(amsn,1);

        open.onsuccess = function(e) {
            let db = e.target.result;
            let tx = db.transaction(amsn, "readwrite");
            let store = tx.objectStore(amsn);
        
            let getCriteria = store.get("criteria");

            getCriteria.onsuccess = function(){
                if(criteriaList.length > 0) {
                    for (let i = 0; i < criteriaList.length; i++) {
                        saveCriteriaRow(i);
                    }
                }
            }

            let getRemarks = store.get("auditRemarks");
            
            getRemarks.onsuccess = function(){
                let data = getRemarks.result.text;
                if (data !== $("#auditRemarks").val()) {
                    let remarks = {};
                    remarks.text = $("#auditRemarks").val();
                    remarks.isMemoChanged = true;
                    let updateRemarks = store.put(remarks,"auditRemarks");
                }
            }
        }
    }
}

function saveCriteriaRowInList(row){
    criteriaList[row].amResult.pfCode = $('#passFail'+row).val();
    criteriaList[row].memo.resultText = $('#criteriaResults').val();
}

function saveCriteriaRow(row){

    amsn = $('#amsn').val();
    let open = indexedDB.open(amsn,1);

    open.onsuccess = function(e) {
        let db = e.target.result;
        let tx = db.transaction(amsn, "readwrite");
        let store = tx.objectStore(amsn);
    
        let getCriteria = store.get("criteria");

        getCriteria.onsuccess = function(){
            let criteriaData =  getCriteria.result;
            criteriaData.criteriaDetailsResponseListDTO[row].amResult.pfCode = criteriaList[row].amResult.pfCode;
            criteriaData.criteriaDetailsResponseListDTO[row].memo.resultText = criteriaList[row].memo.resultText;
            let updatePassFail = store.put(criteriaData,"criteria");
        }
    }

}

function openAuditRemarks(){
    let amsn = $('#amsn').val();
    let open = indexedDB.open(amsn,1);

    open.onsuccess = function(e) {
        let db = e.target.result;
        let tx = db.transaction(amsn, "readwrite");
        let store = tx.objectStore(amsn)

        let getRemarks = store.get("auditRemarks");
        
        getRemarks.onsuccess = function(){
            
            $('#auditRemarks').val(getRemarks.result.text);
        }
        

    }   
}

function openCriteria(){

    let amsn = $('#amsn').val();
    let open = indexedDB.open(amsn,1);
    $('#criteriaCodes').empty();

    open.onsuccess = function(e) {
        let db = e.target.result;
        let tx = db.transaction(amsn, "readwrite");
        let store = tx.objectStore(amsn)

        let getCriteria = store.get("criteria");

        getCriteria.onsuccess = function(){

            $("#auditToolsTotalPossibleScore").html('<b>Total Possible Score: </b>' + isNull(getCriteria.result.auditRecord.totalPossible));
            $("#auditToolsTotalScore").html('<b>Total Score: </b>' + isNull(getCriteria.result.auditRecord.totalScore));
            $("#auditToolsTotalWeightedScore").html('<b>Total Weighted Score: </b>' + isNull(getCriteria.result.auditRecord.totalWeighted));
            $("#auditToolsPerMaxScore").html('<b>% of Max Weighted Score: </b>' + isNull(getCriteria.result.auditRecord.pcntMaxWeighted));
            $("#auditToolsTotalPassed").html('<b>Total Passed: </b>' + isNull(getCriteria.result.auditRecord.totalPassed));
            $("#auditToolsTotalFailed").html('<b>Total Failed: </b>' + isNull(getCriteria.result.auditRecord.totalFailed));
            $("#auditToolsPerQualityPassed").html('<b>% of Quality Passed: </b>' + isNull(getCriteria.result.auditRecord.pcntPassed));
            
            $("#auditToolsDateStarted").html('<b>Date Started: </b>' + isNull(getCriteria.result.auditRecord.dateStarted));
            $("#auditToolsPerformedBy").html('<b>Performed By :</b>' + isNull(getCriteria.result.auditRecord.whoModified));
            $("#auditToolsDateCompleted").html('<b>Date Completed: </b>' + isNull(getCriteria.result.auditRecord.dateCompleted));
            $("#auditToolsCompletedBy").html('<b>Completed By :</b>' + isNull(getCriteria.result.auditRecord.completedByName));
            $("#auditToolsAuditApproved").html('<b>Audit Approved: </b>' + isNull(getCriteria.result.auditRecord.auditApproved));
            $("#auditToolsApproved").html('<b>Approved By: </b>' + isNull(getCriteria.result.auditRecord.whoApproved));
            $("#auditToolsDateApproved").html('<b>Date Approved: </b>' + isNull(getCriteria.result.auditRecord.dateApproved));


            if(getCriteria.result.criteriaDetailsResponseListDTO.length > 0){
                criteriaList = getCriteria.result.criteriaDetailsResponseListDTO;
                for (let i=0;i<getCriteria.result.criteriaDetailsResponseListDTO.length;i++){
                    $('#criteriaCodes').append('<tr class="clickable-row" id='+i+'><td>'+ getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critCode +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].critDesc) +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].minScore) +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].maxScore) +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].weight) +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.score) +
                    '</td><td>'+ ' ' +
                    '</td><td>'+ '<select id="passFail'+i+'" class="form-control update-view"></select>' +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.caRequired) +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.operationStatus) +
                    '</td><td>'+ isNull(getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.caNumber) +
                    '</td></tr>');
                }
                for(let a=0;a< $('#criteriaCodes tr').length;a++){
                    for(let i=0;i<getCriteria.result.passFailCodesListDTO.length;i++){
                        $('#passFail'+a).append('<option>'+ getCriteria.result.passFailCodesListDTO[i].pfCode +'</option>'); 
                    }

                    $('#passFail'+a).val(getCriteria.result.criteriaDetailsResponseListDTO[a].amResult.pfCode);
                
                }
                let tableLength = $('#criteriaCodes').length;
                if(tableLength >= 1){
                    $('#0').addClass('active').siblings().removeClass('active');
                    fillMemoText(0);
                }
            }
            
        }
    }
    return;
}

function openIdentification(){
    let amsn = $('#amsn').val();
    let open = indexedDB.open(amsn,1);

    open.onsuccess = function(e) {
        let db = e.target.result;
        let tx = db.transaction(amsn, "readwrite");
        let store = tx.objectStore(amsn)
        let getIdentification = store.get("identification");

        getIdentification.onsuccess = function(){
            $("#businessUnit").html('<b>Business Unit: </b>' + isNull(getIdentification.result.amRecord.businessUnit));

            $("#supplierInformationSupplier").html(isNull(getIdentification.result.amRecord.supplier));
            $("#supplierInformationAdd1").html(isNull(getIdentification.result.amRecord.Add1));
            $("#supplierInfomationRating").html(isNull(getIdentification.result.amRecord.voverall));
            $("#supplierInfomationRating3").html(isNull(getIdentification.result.amRecord.voverall3));
            $("#supplierInfomationRating6").html(isNull(getIdentification.result.amRecord.voverall6));
            $("#supplierInfomationRating12").html(isNull(getIdentification.result.amRecord.voverall12));
            $("#supplierInfomationOverall").html(isNull(getIdentification.result.amRecord.vquality));
            $("#supplierInfomationOverall3").html(isNull(getIdentification.result.amRecord.vquality3));
            $("#supplierInfomationOverall6").html(isNull(getIdentification.result.amRecord.vquality6));
            $("#supplierInfomationOverall12").html(isNull(getIdentification.result.amRecord.vquality12));

            $("#IdentificationSummary").html('<b>Summary: </b>' + isNull(getIdentification.result.amRecord.summary));
            $("#IdentificationSupplier").html('<b>Supplier: </b>' + isNull(getIdentification.result.amRecord.supplier));
            $("#IdentificationSiteCode").html('<b>Site Code: </b>' + isNull(getIdentification.result.amRecord.siteCode));
            $("#IdentificationDateAuditDue").html('<b>Date Audit Due: </b>' + isNull(getIdentification.result.amRecord.dateComplete));
            $("#IdentificationDateStarted").html('<b>Date Started: </b>' + isNull(getIdentification.result.amRecord.dateStarted));
            $("#IdentificationDateCompleted").html('<b>Date Completed: </b>' + isNull(getIdentification.result.amRecord.dateCompleted));
            $("#IdentificationAuditStatus").html('<b>Audit Status: </b>' + isNull(getIdentification.result.amRecord.auditStatus));
            $("#IdentificationStartedBy").html('<b>Started By: </b>' + isNull(getIdentification.result.amRecord.startedBy));
            $("#IdentificationRevisitedBy").html('<b>Revisited By: </b>' + isNull(getIdentification.result.amRecord.whoModified));
            $("#IdentificationDateRevised").html('<b>Date Revised: </b>' + isNull(getIdentification.result.amRecord.dateModified));
            $("#IdentificationRevision").html('<b>Revision:</b>' + isNull(getIdentification.result.amRecord.revision));
            $("#IdentificationDateApproved").html('<b>Date Approved: </b>' + isNull(getIdentification.result.amRecord.dateApproved));
            $("#IdentificationApprovedBy").html('<b>Approved By: </b>' + isNull(getIdentification.result.amRecord.whoApproved));

            $("#IdentificationLocationCode").html('<b>Location Code: </b>' + isNull(getIdentification.result.amRecord.location));
            $("#IdentificationLocationDescription").html("<b>Location Description: </b>" + isNull(getIdentification.result.amRecord.locateCodeDesc));
            $("#IdentificationFactoryCode").html('<b>Factory Code: </b>' + isNull(getIdentification.result.amRecord.factoryCode));
            $("#IdentificationFactoryDesc").html("<b>Factory Desc: </b>" + isNull(getIdentification.result.amRecord.factoryDesc));
            $("#IdentificationProgramCode").html('<b>ProgramCode: </b>' + isNull(getIdentification.result.amRecord.programCode));
            $("#IdentificationAssignedTo").html('<b>Assigned To: </b>' + isNull(getIdentification.result.amRecord.assignedTo));
            $("#IdentificationToBeAudited").html('<b>To Be Audited: </b>' + isNull(getIdentification.result.amRecord.toBeAudited));
            $("#IdentificationCustomer").html('<b>Customer: </b>' + isNull(getIdentification.result.amRecord.customerNumber));
            
            //Audit Objective
            $("#AuditObjectives").append(isNull(getIdentification.result.objCommentText));

            //Process Code List
            $('#processList').empty();
            if(getIdentification.result.procCodeTabVisible == false){
                $("#processListVisible").hide();
            }
        
            for (let i=0;i<getIdentification.result.amAuditToProcTabDTO.length;i++){
                $('#processList').append('<tr><td> '+getIdentification.result.amAuditToProcTabDTO[i].processCode+'</td><td>'+getIdentification.result.amAuditToProcTabDTO[i].description+'</td><td>'+getIdentification.result.amAuditToProcTabDTO[i].businessUnit+'</td></tr>');
            }

            //commodityList
            $('#commodityList').empty();
            if(getIdentification.result.commCodeTabVisible == false){
                $("#commodityListVisible").hide();
            }

            for (let i=0;i<getIdentification.result.amAuditToCommCodeTabDTO.length;i++){
                $('#commodityList').append('<tr><td> '+getIdentification.result.amAuditToCommCodeTabDTO[i].commRefNum+'</td><td>'+getIdentification.result.amAuditToCommCodeTabDTO[i].description+'</td><td>'+getIdentification.result.amAuditToCommCodeTabDTO[i].businessUnit+'</td></tr>');
            }

            //partNumberList
                $('#partNumberList').empty();
            if(getIdentification.result.partNumTabVisible == false){
                $("#partNumberListVisible").hide();
            }

            for (let i=0;i<getIdentification.result.amAuditToPartNumTabDTO.length;i++){
                $('#partNumberList').append('<tr><td> '+getIdentification.result.amAuditToPartNumTabDTO[i].partNumber+'</td><td>'+getIdentification.result.amAuditToPartNumTabDTO[i].description+'</td><td>'+getIdentification.result.amAuditToPartNumTabDTO[i].businessUnit+'</td></tr>');
            }

            //partGroupList
            $('#partGroupList').empty();
            if(getIdentification.result.partGroupTabVisible == false){
                $("#partGroupList").hide();
            }

            for (let i=0;i<getIdentification.result.amAuditToPgrpTabDTO.length;i++){
                $('#partGroupList').append('<tr><td> '+getIdentification.result.amAuditToPgrpTabDTO[i].partGroup+'</td><td>'+getIdentification.result.amAuditToPgrpTabDTO[i].description+'</td><td>'+getIdentification.result.amAuditToPgrpTabDTO[i].businessUnit+'</td></tr>');
            }
        }
    }
    return;
}