import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController, { StateTransitionInfo } from '../../baseComponent.controller';
import { RiMasterRelationDomain } from './riMasterRelation.domain';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import lodash from 'lodash';
import $log from 'hlog';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { isNullOrEmpty } from './../../../utils/objectUtils';
import { RiMasterQueryResultRecordDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryResultRecordDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';

export class RiMasterRelationCommonController extends BaseComponentController {
    riMasterRelationService: any;
    messageDialogBoxService: MessageDialogBoxService;
    domain: RiMasterRelationDomain;
    dateTypes: string[];

    constructor(name: string, riMasterRelationDomain: RiMasterRelationDomain, tipSharedService: TipSharedService, riMasterRelationService: any) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, null, tipSharedService);
        this.riMasterRelationService = riMasterRelationService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = riMasterRelationDomain;
        this.dateTypes = ['dateOfFirstReceipt', 'dateLastInspected', 'dateLastSkipped', 'dateRevised', 'skipDateMod', 'lastInspection', 'lastSkipDate', 'firstDate'];
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    convertDataForServer(record: any) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDate(record[dateType]) : null;
        }
    }

    convertDataForUI(record: any) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDateYyyyMmDd(record[dateType]) : null;
        }
    }

    validateData() {
        if ( !this.validateHeaderData())  {
            let warningMessage = this.getVariMessage(this.vari[0].ENTER_HEADER_DATA);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.domain.record.isSkipLotModified && !this.domain.record.skipFrequency) {
            let warningMessage = this.getVariMessage(this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.domain.record.isSkipLotModified && !this.domain.record.skipChngReason) {
            let warningMessage = this.getVariMessage(this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateHeaderData() {
        if ((isNullOrEmpty( this.domain.record.partNumber ) && !this.domain.partNumberDisabled)  ||
            (isNullOrEmpty( this.domain.record.manufacturer ) && !this.domain.manufacturerDisabled) ||
            (isNullOrEmpty( this.domain.record.siteCode ) && isNullOrEmpty( this.domain.record.supplier ) && !this.domain.supplierSiteCodeDisabled) ||
            (isNullOrEmpty( this.domain.record.partFamily ) && !this.domain.partFamilyDisabled)) {
            return false;
        }
        return true;
    }

    saveData() {
        if (this.domain.record.riMasterPk == 0 && this.domain.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.record.partNumber);
        }
        if (this.domain.record.riMasterPk == 0 && this.domain.record.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.record.supplier);
        }
        
        let recordCopy: RiMasterQueryResultRecordDTO = lodash.cloneDeep(this.domain.record);
        this.convertDataForServer(recordCopy);
        let params: RiMasterSaveUpdateDeleteRequestDTO = {
            "riMaster":                 recordCopy,
            "businessUnit":             this.userData.businessUnit,
            "isCreating":               this.domain.isNewRecord(),
            "isUpdating":               recordCopy.riMasterPk > 0 ? true : false,
            "isDeleting":               false,
            "isReactivating":           false,
            "manufacturerDisabled":     this.domain.manufacturerDisabled,
            "partFamilyDisabled":       this.domain.partFamilyDisabled,
            "supplierSiteCodeDisabled": this.domain.supplierSiteCodeDisabled,
            "partNumberDisabled":       this.domain.partNumberDisabled
        };
        if (params.isCreating && !this.validateData()) {
            return;
        }
        this.riMasterRelationService.saveUpdateDeleteRiMasterRecord(params)
            .subscribe(data => {
                $log.info('saveUpdateRiMasterRelation: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.convertDataForUI(data.riMaster);
                    this.domain.currentSelectedRecord = data.riMaster;
                    this.domain.copycurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.updateRecordInGrid(data.riMaster, this.filterBy.bind(this));
                    this.changeRecordTo(data.riMaster);
                    this.domain.clearFlags();
                }
            });
    }

    filterBy(record: RiMasterQueryResultRecordDTO, item: RiMasterQueryResultRecordDTO) {
        return item.riMasterPk == record.riMasterPk && record.businessUnit == record.businessUnit;
    }

    changeRecordTo(record: RiMasterQueryResultRecordDTO) {
        this.domain.record = record ? lodash.cloneDeep(record) : {};
        this.recordChanged(this.domain.record);
    }

    recordChanged(record: RiMasterQueryResultRecordDTO) {
        this.domain.record = record;
        this.domain.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || 
        (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().rstatus != "A");
    }

    updateRecordInGrid(record: any, filterBy: Function) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
            this.domain.setCurrentRecordIndex(currentGridResults.length-1);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.isNewRecord() && transitionInfo.goingToState != transitionInfo.leavingState && !(transitionInfo.goingToState.includes("rimasterrelationformview")))
                    || (!this.domain.isNewRecord() && (this.domain.recordEdited || this.domain.relationDataEdited) && transitionInfo.goingToState != transitionInfo.leavingState )) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
