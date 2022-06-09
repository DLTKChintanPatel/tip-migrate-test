// LINT_TAG 5BEBDA2F2695A2B3E51DDDA607092F37D608626BC1E8C62EAFB65AFA7D3FF62C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var itemMasterHoldData = {};
var isHoldError = false;

class ItemMasterControlFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'ItemMasterControlFormController', dataService, $state, $q, $scope );
        $log.info( "ItemMasterControlFormController" );
        this.name = 'itemMasterControlForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initAttachmentBars();
        this.clearData();
        $('#itemMasterControlModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#itemMasterControlModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#itemMasterControlModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#itemMasterControlModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    clearData () {
        itemMasterHoldData = {};
        this.itemMasterHoldData = {};
        this.holdComments = '';
        this.itemHoldAttachSettings.businessUnit = "";
        this.itemHoldAttachSettings.attachmentGrp = 0;
    }

    getDisabled () {
        if ( itemMasterHoldData == null || Object.keys( itemMasterHoldData ).length == 0 ) {
            return true;
        } else {
            // $log.info("getDisabled");
            if ( Object.keys( this.itemMasterHoldData ).length == 0 ) {
                this.updateViews();
            }
            return false;
        }
    }

    btnOkClick () {
        this.clearData();
        if ( typeof parentScope.itemMasterClickOk === "function" ) {
            parentScope.itemMasterClickOk();
        }
    }

    btnNoClick () {
        this.clearData();
    }

    btnYesClick () {
        angular.element( "#itemMasterControlModal" ).modal( "show" );
    }

    updateViews () {
        this.itemMasterHoldData = itemMasterHoldData;
        this.itemMasterHoldData.dateModified = this.dateToFrmtDate( this.itemMasterHoldData.dateModified );
        this.itemMasterHoldData.dateHeld = this.dateToFrmtDate( this.itemMasterHoldData.dateHeld );
        this.itemMasterHoldData.dateReleased = this.dateToFrmtDate( this.itemMasterHoldData.dateReleased );

        this.initAttachmentBars();
        this.loadMemoText();
        this.itemHoldAttachSettings.businessUnit = this.itemMasterHoldData.businessUnit;
        this.itemHoldAttachSettings.attachmentGrp = this.itemMasterHoldData.attachGrpReason;

        if ( this.itemMasterHoldData.partIsOnHold == 'T' ) {
            // if (isHoldError) {
            //     this.warningMessage = this.lang.HOLD_OP_PART_PREVENT;
            // } else {
            let msg = this.lang.HOLD_USE_PART_WARNING;
            this.warningMessage = msg.replace( "%1%", this.itemMasterHoldData.partNumber );
            // }
        }
    }

    initAttachmentBars () {
        this.itemHoldAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.itemHoldAttachSettings );
    }

    loadMemoText () {
        let memoRequestDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.itemMasterHoldData.reasonForHoldMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
            this.dataService.getMemo( memoRequestDto )
                .then( data => {
                    this.holdComments = data.data.text;
                    $log.info( "memo:" + data.data.text );
                } );
        } else {
            this.holdComments = '';
        }
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.itemMasterHoldData.whoModified, this.lang.REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownHeldBy() {
        this.viewInfoDrilldown(this.itemMasterHoldData.whoHeld, this.lang.HELD_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownReleasedBy() {
        this.viewInfoDrilldown(this.itemMasterHoldData.whoReleased, this.lang.RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
}

function isHoldCheckError ( holdCheckEnum ) {
    $log.info( "isHoldCheckError" );

    switch ( holdCheckEnum ) {
        case parentScope.enums.ITEM_MASTER_HOLD.CLOSEWORKORDER:
            return ( itemMasterHoldData.holdWoClose == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.ASSIGNSERIALS:
            return ( itemMasterHoldData.holdSnAssign == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.COMPLETECONFIGURATION:
            return ( itemMasterHoldData.holdCompleteConfig == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.DEVICEAPPROVAL:
            return ( itemMasterHoldData.holdDeviceApproval == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.ADDLOWERCONFIGURATION:
            return ( itemMasterHoldData.holdConfigLower == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.INTERNALSERIALS:
            return ( itemMasterHoldData.holdInternalSn == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.SCANTOSTOCK:
            return ( itemMasterHoldData.holdScanStock == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.TESTINSPECTION:
            return ( itemMasterHoldData.holdTestInspect == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION:
            return ( itemMasterHoldData.holdCompleteInspect == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.COMPLETERIINSPECTION:
            return ( itemMasterHoldData.holdRiInspect == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.GIVEWARNING:
            return ( itemMasterHoldData.partIsOnHold == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.COMPLETESFEOPERATION:
            return ( itemMasterHoldData.holdCompleteSfeOperation == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION:
            return ( itemMasterHoldData.holdBeginInspect == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.BEGINRIINSPECTION:
            return ( itemMasterHoldData.holdBeginRiInspect == 'T' );
        case parentScope.enums.ITEM_MASTER_HOLD.BEGINSFEOPERATION:
            return ( itemMasterHoldData.holdBeginSfeOperation == 'T' );
        default:
            throw "Invalid ITEM_MASTER_HOLD enum ";
    }
}

export function checkItemMasterControl ( pageScope, passedPartNumber, holdCheckEnums, showItemHoldWarning ) {
    $log.info( "checkItemMasterControl" );
    parentScope = pageScope;

    let holdCheckEnum = null;

    if ( holdCheckEnums && holdCheckEnums.length > 0 ) {
        holdCheckEnum = holdCheckEnums[0];
    }

    let params = {
        "holdCheck":    holdCheckEnum,
        "loginId":      pageScope.userData.loginId,
        "businessUnit": pageScope.userData.businessUnit,
        "partNumber":   passedPartNumber
    };

    return pageScope.dataService.getItemMasterHold( params ).then( data =>{
        let result = [];

        if ( data.data.message ) {
            // angular.element('#programQuery').modal('hide');
            pageScope.warningMessage = data.data.message;
            angular.element( '#warningMessage' ).modal( 'show' );
            return result;
        } else {
            itemMasterHoldData = data.data.gItemMasterHold;

            if ( holdCheckEnum == null ) {
                angular.element( "#itemMasterControlModal" ).modal( "show" );
            } else if ( itemMasterHoldData ) {
                result.push( true ); // something is on hold for this part
                for ( i = 0; i < holdCheckEnums.length; i++ ) { // are one of the Enums we are looking for on hold?
                    holdCheckEnum = holdCheckEnums[i];
                    isHoldError = isHoldCheckError( holdCheckEnum );
                    if ( isHoldError ) {
                        result.push( holdCheckEnum );
                    }
                }
                if ( showItemHoldWarning && result.length > 1 ) {
                    angular.element( "#showControlMessage" ).modal( "show" );
                }
            }
            return result;
        }
    } );
}

export default ItemMasterControlFormController;