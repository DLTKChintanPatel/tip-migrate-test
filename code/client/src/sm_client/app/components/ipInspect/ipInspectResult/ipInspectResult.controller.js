// LINT_TAG FA11820B6656C34239E570E119046BBAD1F8B042A6E178FCFC89FD709FB4E6A5
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import dataManager from '../../woList/dataManager/dataManager';


class IpInspectResultController extends IpInspectController{
    constructor(ipInspectResultService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout, restService) {
        super('ipInspectResult', dataService, ipinspectdomain, ipInspectResultService, $state, $stateParams, $q, $scope, $timeout);

        this.domain = ipinspectdomain;
        this.restService = restService;
        
        this.userData = this.dataService.getUser().getUserData();

        this.ipInspectResultService = ipInspectResultService;
        this.InspectResultGridContainer = 'ipInspectRedultGridContainer';
        this.traceableRecord = false;
        this.modalContinue = () => null;
        this.modalNo = () => null;
        this.allowPrintLabel = false;
        this.inspectionViewOnly = false;
        this.InspectResultGridContainer = 'ipInspectRedultGridContainer';
        this.traceableRecord = false;
        this.isCreateNcDisable = false;
        this.originalInspectorRemarks = "";
        this.currentInspectorRemarks = "";
        this.totalNcQtyInLinkedNC = 0;
        this.quantities = {
            openQuanitity : 0,
            qtyAcceptedChanged : 0,
            qtyScrapChanged : 0,
            qtyMrbChanged : 0,
            qtyAcceptedNew : 0,
            qtyScrapNew : 0,
            qtyMrbNew : 0
        };
        this.activate();
        this.getInspectionData();
        //this.bindDataToScreen();
        this.getTotalNcQtyForLinkedNC();
        
    }

    activate(){
        super.activate();
    }
    
    getInspectionData() {
        let params = {
            "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
            "lockRecord": this.canEditIP()
        };
        var self = this; //to prevent issues on mult data call promises, use "self" in call instead of "this"
        this.ipInspectResultService.getIPInspectDTO(params).then( data => {
            $log.info("getInspectionData: ", data);
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element('#warningMessageModal').modal('show');
            } else {
                self.domain.inspectDetails = data; // TODO
                self.traceableRecord = ((self.domain.inspectDetails.ipRec.isSerialized == 'T' || self.domain.inspectDetails.ipRec.isLotControlled == 'T')) ? true : false; //to decide which is serialized
                this.getIpInspectorMemo();
                this.calculateOpenQuantity();
                angular.copy(self.domain.inspectDetails, self.domain.origDetails);
                self.inspectionData = self.domain.inspectDetails;
                self.allowPrintLabel = self.inspectionData.ipTypeObj.labelSn === 1 && this.domain.inspectDetails.ipRec.dateCompleted;
                self.modified = false;
                this.bindDataToScreen();
            }
        });
    }

    calculateOpenQuantity(){
        this.quantities.openQuantity = (parseInt(this.domain.inspectDetails.ipRec.lotQty) - parseInt(this.domain.inspectDetails.ipRec.qtyAccepted)
                        - parseInt(this.domain.inspectDetails.ipRec.qtyScrap) - parseInt(this.domain.inspectDetails.ipRec.qtyMrb)
                        - parseInt(this.quantities.qtyAcceptedChanged) - parseInt(this.quantities.qtyScrapChanged)
                        - parseInt(this.quantities.qtyMrbChanged));
    }
    getIpInspectorMemo(){
        if(this.domain.inspectDetails.ipRec.lotResultMtsn){
            let ipParams = {
                businessUnit: this.domain.inspectDetails.ipRec.businessUnit,
                moduleType: 'IP',
                rStatus: 'A',
                mtsn: this.domain.inspectDetails.ipRec.lotResultMtsn
            };
            this.dataService.getMemoText(ipParams).then(data =>{
                if (data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessageModal').modal('show');
                } else {
                    if (data.data){
                        this.currentInspectorRemarks = data.data.text;
                        this.originalInspectorRemarks = this.currentInspectorRemarks;
                    }
                }
            });
        }
    }

    bindDataToScreen() {
        this.loadUILayout();
    }

    loadUILayout(){
        this.defaultUiFields();
        this.formatDate();
        this.assignViewDataSources(this.traceableRecord);
    }
    assignViewDataSources(traceableRecord) {
        this.combinedArrayofAllSection = [];

        if(traceableRecord){
            for(var i = 0; i < this.traceableViewList.length; i++){
                this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat(this.traceableViewList[i]);
                this.assignUILayoutDataSources(this.traceableViewList[i]);
            }
        }else{
            for(var i = 0; i < this.nonTraceableViewList.length; i++){
                this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat(this.nonTraceableViewList[i]);
                this.assignUILayoutDataSources(this.nonTraceableViewList[i]);
            }
        }

        this.lookUpIElementById = super.createAndLoadLookUpMap(this.combinedArrayofAllSection);
        super.setScreenViewOnly(this.combinedArrayofAllSection);

    }

    assignViewList(viewList){
        for(var i = 0; i < this.viewList.length; i++){
            this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat(this.viewList[i]);
            this.assignUILayoutDataSources(this.viewList[i]);
        }
    }
    formatDate(){
        this.domain.inspectDetails.ipRec.dateInsp = this.domain.inspectDetails.ipRec.dateInsp ? this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateInsp) : null;
        this.domain.inspectDetails.ipRec.dateCompleted = this.domain.inspectDetails.ipRec.dateCompleted ? this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateCompleted) : null;
    }

    defaultUiFields() { 
        //traceableview, has SN
        if(this.traceableRecord){
            this.traceableViewList = [
                this.traceableView1 = [
                {
                    id: "inspQuantity",
                    elementType: "number",
                    displayLabelID: "INSPQTY",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec", 
                    bindValue: "lotQty",
                },
                {
                    id: "openQuantity",
                    elementType: "number",
                    displayLabelID: "OPEN_QTY",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "quantities",
                    bindValue: "openQuantity",
                },
                {
                    id: "AcceptedQuantity",
                    elementType: "number",
                    displayLabelID: "QUANTITY_ACCEPTED",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue: "qtyAccepted",
                },
                {
                    id: "scrapQuantity",
                    elementType: "number",
                    displayLabelID: "QUANTITY_SCRAPPED",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue:"qtyScrap",
                },
                {
                    id: "nonconformQuantity",
                    elementType: "number",
                    displayLabelID: "QUANTITY_NCR",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue: "qtyMrb",
                },
            ],
            this.traceableView2 = [
                {
                    id: "inspectStartDate",
                    elementType: "date",
                    displayLabelID: "DATE_INSP_STARTED",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec", 
                    bindValue: "dateInsp"
                },
                {
                    id: "inspectCompleteDate",
                    elementType: "date",
                    displayLabelID: "DATE_INSP_COMPLETE", 
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue: "dateCompleted"
                },
                {
                    id: "inspectedBy",
                    elementType: "input",
                    displayLabelID: "INSPECTED_BY", 
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue: "inspBy"
                },
                {
                    id: "countryOrigin",
                    elementType: "input",
                    displayLabelID: "COUNTRY_ORIGIN",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue: "country"
                },
                {
                    id: "additionalChanges",
                    elementType: "input",
                    displayLabelID: "ADDITIONAL_CHANGES",
                    isVisible: true,
                    isReadOnly: true,
                    dataSourceName: "domain.inspectDetails.ipRec",
                    bindValue: "additionalChanges"
                },
            ]
        ];
            
        }
        else{
            //nontraceable view, no SN
            this.nonTraceableViewList = [
                this.nonTraceableView1 = [
                    {
                        id: "inspQuantity",
                        elementType: "number",
                        displayLabelID: "INSPQTY", 
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec", 
                        bindValue: "lotQty"
                    },
                    {
                        id: "openQuantity",
                        elementType: "number",
                        displayLabelID: "QUANTITY_OPEN",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "quantities",
                        bindValue: "openQuantity",
                        defaultValue : 0
                    },
                ],
                this.nonTraceableView2 = [
                    {
                        id: "AcceptedQuantity",
                        elementType: "number",
                        displayLabelID: "QUANTITY_ACCEPTED",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "qtyAccepted",
                        defaultValue : 0
                    },
                    {
                        id: "AcceptedQuantityChanged",
                        elementType: "number",
                        displayLabelID: "ACCEPTED_QUANTITY_CHANGED",
                        isVisible: true,
                        dataSourceName: "quantities",
                        bindValue: "qtyAcceptedChanged",
                        ngBlurEventName: "updateNewAcceptedQuantity",
                        defaultValue : 0
                    },
                    {
                        id: "AcceptedQuantityNew",
                        elementType: "number",
                        displayLabelID: "ACCEPTED_QUANTITY_NEW",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "quantities",
                        bindValue: "qtyAcceptedNew",
                        defaultValue : 0
                    },
                    {
                        id: "ScrappedQuantity",
                        elementType: "number",
                        displayLabelID: "QUANTITY_SCRAPPED",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "qtyScrap",
                        defaultValue : 0
                    },
                    {
                        id: "ScrappedQuantityChanged",
                        elementType: "number",
                        displayLabelID: "SCRAPPED_QUANTITY_CHANGED",
                        isVisible: true,
                        dataSourceName: "quantities",
                        bindValue: "qtyScrapChanged",
                        ngBlurEventName: "updateNewScrappedQuantity",
                        defaultValue : 0
                    },
                    {
                        id: "ScrappedQuantityNew",
                        elementType: "number",
                        displayLabelID: "SCRAPPED_QUANTITY_NEW",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "quantities",
                        bindValue: "qtyScrapNew",

                    },
                    {
                        id: "NonconformingQuantity",
                        elementType: "number",
                        displayLabelID: "QUANTITY_NONCONFORMING",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "qtyMrb",
                        defaultValue : 0
                    },
                    {
                        id: "NonconformingQuantityChanged",
                        elementType: "number",
                        displayLabelID: "NONCONFORMING_QUANTITY_CHANGED",
                        isVisible: true,
                        dataSourceName: "quantities",
                        bindValue: "qtyMrbChanged",
                        ngBlurEventName: "updateNewNonconformQuantity",
                        defaultValue : 0
                    },
                    {
                        id: "NonconformingQuantityNew",
                        elementType: "number",
                        displayLabelID: "NONCONFORMING_QUANTITY_NEW",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "quantities",
                        bindValue: "qtyMrbNew",
                        defaultValue : 0
                    },
                ],
                this.nonTraceableView3 = [
                    {
                        id: "inspectStartDate",
                        elementType: "date",
                        displayLabelID: "DATE_INSPECTION_STARTED",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "dateInsp"
                    },
                    {
                        id: "inspectCompleteDate",
                        elementType: "date",
                        displayLabelID: "DATE_INSP_COMPLETE",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "dateCompleted"
                    },
                    {
                        id: "inspectedBy",
                        elementType: "input",
                        displayLabelID: "INSPECTED_BY",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "inspBy"
                    },
                    {
                        id: "countryOrigin",
                        elementType: "input",
                        displayLabelID: "COUNTRY_ORIGIN",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "country"
                    },
                    {
                        id: "additionalChanges",
                        elementType: "input",
                        displayLabelID: "ADDITIONAL_CHANGES",
                        isVisible: true,
                        isReadOnly: true,
                        dataSourceName: "domain.inspectDetails.ipRec",
                        bindValue: "additionalChanges"
                    },
                ]
            ];
        }
    }

    updateNewAcceptedQuantity(){
        if(!Number.isInteger(this.quantities.qtyAcceptedChanged) || this.quantities.qtyAcceptedChanged < 0){ //defaulting "" and neg to 0
            this.quantities.qtyAcceptedChanged = 0;
            this.quantities.qtyAcceptedNew = 0;
        }
        else if(this.currentSetQuantity() <= this.domain.inspectDetails.ipRec.lotQty){
            this.quantities.qtyAcceptedNew = parseInt(this.quantities.qtyAcceptedChanged) + parseInt(this.domain.inspectDetails.ipRec.qtyAccepted);
        }
        else{
            this.warningMessage = "cannot have new quantities greater than open quantities";
            angular.element('#warningMessageModal').modal('show');
            this.quantities.qtyAcceptedChanged = 0;
        }
        this.quantities.currentOpenQuantity = this.calculateOpenQuantity();    
    }

    updateNewScrappedQuantity(){
        if(!Number.isInteger(this.quantities.qtyScrapChanged) || this.quantities.qtyScrapChanged < 0){
            this.quantities.qtyScrapChanged = 0;
            this.quantities.qtyScrapNew = 0;
        }
        else if(this.currentSetQuantity() <= this.domain.inspectDetails.ipRec.lotQty){
            this.quantities.qtyScrapNew = parseInt(this.quantities.qtyScrapChanged) + parseInt(this.domain.inspectDetails.ipRec.qtyScrap);
        }
        else{
            this.warningMessage = "cannot have new quantities greater than open quantities";
            angular.element('#warningMessageModal').modal('show');            
            this.quantities.qtyScrapChanged = 0;
        }
        this.quantities.currentOpenQuantity = this.calculateOpenQuantity();
    }

    updateNewNonconformQuantity(){
        if(!Number.isInteger(this.quantities.qtyMrbChanged) || this.quantities.qtyMrbChanged < 0){
            this.quantities.qtyMrbChanged = 0;
            this.quantities.qtyMrbNew = 0;
        }
        else if(this.currentSetQuantity() <= this.domain.inspectDetails.ipRec.lotQty){
            this.quantities.qtyMrbNew = parseInt(this.quantities.qtyMrbChanged) + parseInt(this.domain.inspectDetails.ipRec.qtyMrb);
        }
        else{
            this.warningMessage = "cannot have new quantities greater than open quantities";
            angular.element('#warningMessageModal').modal('show');
            this.quantities.qtyMrbChanged = 0;
        }
        this.quantities.currentOpenQuantity = this.calculateOpenQuantity();
    }

    currentSetQuantity(){
        return (parseInt(this.quantities.qtyAcceptedChanged)  + parseInt(this.quantities.qtyScrapChanged)
              + parseInt(this.quantities.qtyMrbChanged) + parseInt(this.domain.inspectDetails.ipRec.qtyAccepted)
              + parseInt(this.domain.inspectDetails.ipRec.qtyScrap) + parseInt(this.domain.inspectDetails.ipRec.qtyMrb));
    }

    getTraceableGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        //gridConfig['columns'] = this.ipInspectResultService.get?????(lang); get list of "some" records. that's what i saw in legacy at least
        gridConfig['columnAutoWidth'] = true;
        gridConfig['paging'] = {
            pageSize: 5
        };
        gridConfig['height'] = 200;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        };       
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);     
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
            this.updateFormFields(e);  
        };     
        return gridConfig;
    }
    updateFormFields(){
        //TODO, calculate all rows to populate values properly
    }

    getTotalNcQtyForLinkedNC(){
        if(this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0){
            let params={
                modLinkFrom: "IP",
                modLinkSN: this.domain.inspectDetails.ipRec.ipsn,
                businessUnit: this.domain.inspectDetails.ipRec.businessUnit
            };

            this.ipInspectResultService.getTotalNcQtyForLinkedNC(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element("#warningMessageModal").modal("show");
                }
                else{
                    this.totalNcQtyInLinkedNC = data.totalNcQty;
                    this.createNcEnableDisable();                
                }
            });
        }

    }

    createNcEnableDisable(){
        this.isCreateNcDisable = false;
        if(this.domain.ncPwAdmin.allowDocumentCreation == "F" || !this.domain.inspectDetails.ipRec.qtyMrb || this.domain.inspectDetails.ipRec.qtyMrb <= 0 
            || (this.domain.inspectDetails.ipRec.qtyMrb <= this.totalNcQtyInLinkedNC) || this.domain.inspectDetails.ipTypeObj.usingNcTrace == "F"){
                this.isCreateNcDisable = true;
        }
    }

    printLabel(){
        if(this.domain.inspectDetails.ipTypeObj.labelPrompt === "Y") {
            this.modalContinue = () => {
                this.modalContinue = () => null;
                this.modalNo = () => null;
                this.doDownload();
            };
            this.modalNo = () => {
                this.modalContinue = () => null;
                this.modalNo = () => null;
            }
            this.warningMessage = this.vari[0].PRINT_A_LABEL;
            angular.element('#warningMessageYesNo').modal('show');
        } else {
            this.doDownload();
        }
    }

    doDownload() {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild(form);
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + '/ip/downloadCSV';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);
        this.warningMessage = this.vari[0].CSV_CREATED;
        angular.element('#warningMessage').modal('show');
        
        return form;
    }

    addFieldsToDownloadForm(form) {
        let data = JSON.stringify(this.prepParamsForReport());
        let hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "data");
        hiddenField.setAttribute("value", data);
        form.appendChild(hiddenField);
    }

    prepParamsForReport(){
        return {
            workOrder: this.inspectionData.ipRec.workOrder,
            partNumber: this.inspectionData.ipRec.partNumber,
            partDesc: this.inspectionData.ipRec.partDesc,
            lotQty: this.inspectionData.ipRec.lotQty,
            qtyAccepted: this.inspectionData.ipRec.qtyAccepted,
            loginId: this.userData.loginId,
            remarks: this.currentInspectorRemarks,
            etiHours: "",
            modifications: "",
            serialList: this.inspectionData.serialList.map(entry => {
                return {
                    serialNumber: entry.serialNum,
                    childNcsn: entry.childNcsn,
                    childNcsnStatus : entry.childNcsnStatus
                };
            })
        };
    }


}

export default IpInspectResultController;