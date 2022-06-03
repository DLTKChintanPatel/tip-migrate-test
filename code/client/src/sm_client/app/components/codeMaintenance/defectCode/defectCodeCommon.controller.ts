
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {DefectCodeDomain} from './defectCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import { showModal } from '../../../utils/htmlComponentUtils';


export class DefectCodeCommonController extends BaseComponentController {
    domain: DefectCodeDomain;
    uiRouter: UIRouter;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, defectCodeDomain: DefectCodeDomain, rootScope: any) {
        super(name, dataService, uiRouter, defectCodeDomain, rootScope);

        this.domain = defectCodeDomain;
        this.uiRouter = uiRouter;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectcode.defectcodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectcode.defectcodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectcode.defectcodeformview');
    }

    saveData(record) {
        let params = {
            "isNew":          this.domain.newRecord,
            "defectRecord":   record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.dataService.saveUpdateDefectCode( params )
            .then( data => {
                // $log.info( 'saveUpdateDefectCode: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_CODE);
                    this.rootScope.$broadcast("SET_WARNING_MESS", warningMessage);
                    showModal("#warningMess");
                } else {
                    let defectRecord = data.data.defectRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(defectRecord);
                        this.domain.gridDataResults.push(defectRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, defectRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = defectRecord;
                    }
                    this.domain.currentSelectedRecord = defectRecord;
                    this.domain.saveCancel();
                    this.rootScope.$broadcast('RECORD_CHANGED');
                }
            } );
    }
}
