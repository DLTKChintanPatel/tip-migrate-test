'use strict';
import $log from '../../../../hiram-logger.js';

class NCDispositionManagerService {
    constructor(dataService, $q) {
        this.dataService = dataService; 
        this.$q = $q;       
        // HTTP.set(this, $http);
        // REST.set(this, restService);
    }
    getDispositionManagerData(data) {
        return this.dataService.getDispositionManagerData(data)
            .then(result => {
                for (let i = 0; i < result.data.length; i++) {
                    const dispositionManager = result.data[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                return result.data});        
    }
    getDispositionManagerAuditData(data) {
        return this.dataService.getDispositionManagerAuditData(data)
            .then(result => {
                for (let i = 0; i < result.data.length; i++) {
                    const dispositionManager = result.data[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                }
                return result.data});        
    }
    isActionCompleteEditable(taskCode) {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
            case 'a':
                return true;
            case 'i':
                return false;
            case 'b':
                return true;
            default:
                $log.error('isActionCompleteEditable - invalid case: ', taskCode);
                return false;
            }
        } else {
            return false;
        } 
    }
    isInspectionCompleteEditable(taskCode) {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
            case 'a':
                return false;
            case 'i':
                return true;
            case 'b':
                return true;
            default:
                $log.error('isInspectionCompleteEditable - invalid case: ', taskCode);
                 return false;
            }
        } else {
            return false;
        }
    }
    getDefectCodes(data) {     
        return this.dataService.nonconformanceDefectCodes(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/DefectCodes';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getDispositionCodes(data) {     
        return this.dataService.nonconformanceDispositionCodes(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/DispositionCodes';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getNonConformances(data) {
        return this.dataService.getNonConformances(data).then(result => result.data);        
        // const url = REST.get(this).getUrl() + '/Nonconformances/Get';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    getNcDispositionManagerColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Letter Line',
                dataField: 'ncLine'
            }, {
                alignment: 'center',
                dataField: 'actionCompleteBool',
                caption: 'Action Complete',
                allowEditing: true,
                width: 65,           
                dataType: 'boolean'
            }, {
                alignment: 'center',
                dataField: 'inspectionCompleteBool',
                caption: 'Inspection Complete',
                allowEditing: true,
                width: 65,           
                dataType: 'boolean'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Completed By',
                dataField: 'actionCompletedBy'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Date Completed',
                dataField: 'dateActionCompleted'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Inspected By',
                dataField: 'inspectedBy'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Date Inspected',
                dataField: 'dateInspected'
            }            
        ];
    }
    
    getNcDispositionManagerAuditColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Revision',
                dataField: 'revision'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Disposition Code',
                dataField: 'disposition'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Letter Line',
                dataField: 'ncLine'
            }, {
                alignment: 'center',
                dataField: 'actionCompleteBool',
                caption: 'Action Complete',
                allowEditing: false,
                width: 65,           
                dataType: 'boolean'
            }, {
                alignment: 'center',
                dataField: 'inspectionCompleteBool',
                caption: 'Inspection Complete',
                allowEditing: false,
                width: 65,           
                dataType: 'boolean'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Completed By',
                dataField: 'actionCompletedBy'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Date Completed',
                dataField: 'dateActionCompleted'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Inspected By',
                dataField: 'inspectedBy'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Date Inspected',
                dataField: 'dateInspected'
            } , {
                alignment: "center",
                allowEditing: false,
                caption: 'Who Modified',
                dataField: 'whoModified'
            } , {
                alignment: "center",
                allowEditing: false,
                caption: 'Date Modified',
                dataField: 'dateModified'
            }               
        ];
    }
    
    insertDispositionManagerData(data) {
        $log.info('insertDispositionManagerData: data', data);
        return this.dataService.insertDispositionManagerData(data)
          .then(result => {
                for (let i = 0; i < result.data.length; i++) {
                    const dispositionManager = result.data[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                return result.data});     
    }
    
    saveDispositionManager(data, cleanup) {
        $log.info('saveDispositionManagerData: data', data);
        if(cleanup){
            return this.dataService.saveDispositionManagerData(data, cleanup);
        }else{ 
        return this.dataService.saveDispositionManagerData(data)
            .then(result => {
                for (let i = 0; i < result.data.length; i++) {
                    const dispositionManager = result.data[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }                
               return  result.data});
        }    
    }
    
    saveExistingNonConformance(data, cleanup) {
        if(cleanup){
            return this.dataService.nonconformanceUpdate(data, cleanup);
        }else{
            return this.dataService.nonconformanceUpdate(data, cleanup).then(result => result.data);
        }
        // const url = REST.get(this).getUrl() + '/Nonconformances/Update';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    
    insertDisposition(data) {
        $log.info('insertDisposition: data', data);
        return this.dataService.insertDisposition(data).then(result => result.data);
    }
    
    updateDispositionLine(data) {
        $log.info('updateDispositionLine: data', data);
        return this.dataService.updateDispositionLine(data)
            .then(result => {
                for (let i = 0; i < result.data.length; i++) {
                    const dispositionManager = result.data[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                return result.data});              
    }
    
    process(data) {
        return this.dataService.nonconformanceProcessToNextStatus(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/ProcessToNextStatus';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    
    unlock(data) {
        return this.dataService.nonconformanceUnlock(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    
    static factory (dataService, $q) {
        $log.info('factory');
        return new NCDispositionManagerService(dataService, $q);
    }
}

export default NCDispositionManagerService;
