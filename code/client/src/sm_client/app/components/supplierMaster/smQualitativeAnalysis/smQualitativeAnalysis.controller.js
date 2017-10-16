'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

class SmQualitativeAnalysisController extends SupplierMasterController {
    constructor(smQAService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smQualitativeAnalysis', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.userData = this.dataService.getUser().getUserData();   
        this.smQAService = smQAService;
        this.smQAContainer = 'smQAContainer';
        this.smQAGridConfig = this.getListGridConfig();
        this.smPwadmin = this.domain.getSmPwadmin();
        // this.suppliermasterSelectedRow = this.domain.getSmRecord();    
        this.gridCanEdit = true;
        this.totalScore = 0; 
        this.activate();
        
        
    //     let userData = this.dataService.getUser().getUserData();


    // if (this.domain.smRecords.smResults.siteCode){

    //     let siteDetailsRequestDTO = {
    //         businessUnit: this.userData.businessUnit,
    //         siteCode: this.domain.smRecords.smResults.siteCode,
    //         supplierNumber: this.domain.smRecords.smResults.supplier
    //     };
    //     this.dataService.getSiteDetails(siteDetailsRequestDTO)
    //             .then(data => {
    //                 this.smRecord = data.data; 
    //                 this.smRecord.isSmUpdating = "T";
    //                 this.smRecord.isSmCreating = "F";
    //                 this.loadUILayout();    
    //             });      
    //     } else {
    //         this.smRecord.isSmUpdating = "F";
    //         this.smRecord.isSmCreating = "T";
    //         this.emptySiteInfo();
    //         }
    }
    
     activate() {
        super.activate(); 
        this.loadQAData(); 
    }

    loadQAData(){
        let siteCode;
        this.smQAGridData=[];
        if(this.userData.businessUnitObj.activateSupplierBySiteCode === 'T'){
            if(this.domain.getCurrentSiteCode()){
                siteCode = this.domain.getCurrentSiteCode();
            }
            else{
                siteCode = null;
            }
        }
        else{
            siteCode = this.userData.businessUnitObj.defaultSiteCode
        }
        let params = {
            supplierNumber : "1007",//this.suppliermasterSelectedRow.supplier,
            siteCode : "DHAIVAT",            
            businessUnit : this.userData.businessUnit,
            srCategory : "DEFAULT"//this.suppliermasterSelectedRow.srCategory
        }
        this.smQAService.getQualitativeAnanlysisData(params).then(data => {
            $log.info('getQualitativeAnanlysisData', data);
            if(data.message){

            }
            else{
                let result = this.calculateIndividualScore(data)
                this.smQAGridData = result.srQICRanksList
                this.calculateTotalScore();
            }
        })
    }

    getListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smQAService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'cell'
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smQAContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);  
            }      
        }
        // gridConfig['onCellClick'] = (e) =>{
        //     $log.info('onCellClick ', e);
        //     e.component.selectRows(e.key, false);
        // }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            e.component.selectRows(e.key, true);
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowAdding': false, 
        }
        gridConfig['onRowUpdated'] = (e) =>{
            $log.info('onRowUpdated', e);
            // this.saveTaskPlans(true);
            // this.isRowUpdated = true;  
        }
        gridConfig['onRowUpdating'] = (e) =>{
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if(e.newData.rank != null && e.newData.rank >= 0 && e.newData.rank <= 100){
                e.cancel = false;
                e.key.rank = e.newData.rank;
                e.key.score = (e.key.qicWeight/100)*e.key.rank;
                this.calculateTotalScore();
                this.saveData();
            }
            else{
                this.warningMessage = this.vari[0].ENTER_RANK_IN_RANGE;
                angular.element('#warningMess').modal('show');
                e.component.cancelEditData();
                // e.cancel = false;
            }
            
        }

        return gridConfig;
        
    }

    saveData(){
        let params = {
            srQicRanksList: this.smQAGridData,
            businessUnit: this.userData.businessUnit,
            srCategory: "DEFAULT",
            supplierNumber: "1007",
            siteCode: "DHAIVAT"
        }

        this.smQAService.saveSmQICRanks(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                let result = this.calculateIndividualScore(data)
                this.smQAGridData = result.srQICRanksList
                this.calculateTotalScore();
            }
        })
    }

    calculateTotalScore(){
        let totalScore = 0
        if(this.smQAGridData){
            for(let i=0;i<this.smQAGridData.length;i++){
                // this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalScore = totalScore + this.smQAGridData[i].score;
            }
        }
        this.totalScore = totalScore;
    }

    calculateIndividualScore(data){
        if(data.srQICRanksList){
            for(let i=0;i<data.srQICRanksList.length;i++){
                data.srQICRanksList[i].score =  (data.srQICRanksList[i].qicWeight/100)*data.srQICRanksList[i].rank
            }
        }
        return data;
    }


    /** Convert all string date into javascript object to display in UI*/
    formatDate(){
/*         this.smRecord.dateIdentified = this.smRecord.dateIdentified? this.frmtDateToDate(this.smRecord.dateIdentified) : null;
        this.smRecord.smDateReq = this.smRecord.smDateReq ? this.frmtDateToDate(this.smRecord.smDateReq) : null;
        this.smRecord.dateResponseReceived = this.smRecord.dateResponseReceived ? this.frmtDateToDate(this.smRecord.dateResponseReceived) : null;
        this.smRecord.smExtension = this.smRecord.smExtension ? this.frmtDateToDate(this.smRecord.smExtension) : null;
 */    }

    
}

export default SmQualitativeAnalysisController;