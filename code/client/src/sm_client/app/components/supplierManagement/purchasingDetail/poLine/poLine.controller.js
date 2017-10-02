'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';

class PoLineController extends PurchasingDetailController{
    constructor(poLineService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(poLineService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.poLineService = poLineService;   
        this.vari = this.dataService.returnLanguage();    
        
     //   this.poLineDetails = this.poLineService.currentPOLine;
        this.poLineNoteAttachSettings = {};
        this.causeNotesAttachSettings = {};
        this.selectedClauseNote = "";

        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });       

        this.initAttachmentBars();

        this.purchaseOrderLineNotes = [  
            {
                id: "purchaseOrderLineNotes",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "PURCHASE_ORDER_LINE_NOTES",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "poLineService.currentPOLine",
                bindValue: "poLineNotes",
                attachmentSettingsName: "poLineNoteAttachSettings",
                attachmentSaveEventName: "savePOLineNoteAttachments",
                ngChangeEventName: "", 
            }
        ];
        this.causeNotes =[
            {
                id: "clauseNotes",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CLAUSE_ID_NOTES",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "selectedClauseNote",
                bindValue: "descriptionText",
                attachmentSettingsName: "causeNotesAttachSettings",
                attachmentSaveEventName: "",
                ngChangeEventName: "", 
            }
        ];

        this.assignUILayoutDataSources(this.purchaseOrderLineNotes);
        this.assignUILayoutDataSources(this.causeNotes);
    }

    initAttachmentBars() {
        this.poLineNoteAttachSettings = {
            isViewOnly: false,
            moduleType: "RI",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.causeNotesAttachSettings = {
            isViewOnly: true,
            moduleType: "RI",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.setupAttachBars(this.poLineNoteAttachSettings);
        this.setupAttachBars(this.causeNotesAttachSettings);

    }

    savePOLineNoteAttachments(attachmentGrp) {
        this.poLineService.currentPOLine.attachmentGrp = attachmentGrp;
        this.poLineService.currentPOLine.isAttachmentRevised = 'T';
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.poLineService.getClausesGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.getClauseNote(e.selectedRowsData[0]);
        }
        
        return gridConfig;   
    }

    getClauseNote(rowData){
        if (rowData.clauseMtsn && rowData.clauseMtsn != 0){       
            this.poLineService.getSpecificRemarks(rowData.clauseMtsn).then(data => {
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {                   
                    $log.info('selectedClauseNote return data', data);
                    this.selectedClauseNote = data;
                }
            });;

        }
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }

    newClause(){
//TODO Finish
    }
    deleteClause(){
//TODO Finish
    }
    saveClause(){
//TODO Finish
    }
    cancelClause(){
//TODO Finish
    }
}

export default PoLineController;
