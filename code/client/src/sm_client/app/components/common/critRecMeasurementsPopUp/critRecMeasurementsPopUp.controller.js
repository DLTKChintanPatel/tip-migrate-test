// LINT_TAG 51984756CB49E545C16B72298E09829DEE58F356B51A6DF4527BAE306026DFFF
'use strict';
import ComponentController from '../../components.controller';
var parentScope = {};
var thisScope;

class CritRecMeasurementPopUpController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout) {
        super( 'CritRecMeasurementPopUpController', dataService, $state, $q, $scope );
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.name = 'critRecMeasurementPopUp';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        thisScope = this;
        this.setup();
    }

    setup() {
        $('#critRecMeasurementPopUp').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#critRecMeasurementPopUp').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#critRecMeasurementPopUp').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#critRecMeasurementPopUp').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    clearClicked() {
        this.charDimData.actualX = null;
        this.charDimData.actualY = null;
        this.charDimData.truePosition = null;
    }

    okClicked() {
        parentScope.recordMeasurementPopUpOkClicked(thisScope.charDimData.truePosition, JSON.stringify(thisScope.charDimData));
    }

    zoomIn () {
        this.zoom++;
        $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    actualChanged() {
        this.charDimData.truePosition = (2 * Math.sqrt(Math.pow(this.charDimData.actualX, 2) + Math.pow(this.charDimData.actualY, 2))).toFixed(2);
    }
}

export function openCritRecMeasurementPopUp(pageScope, moduleType, attachment, charDimData) {
    thisScope.attachment = attachment;
    thisScope.moduleType = moduleType;
    thisScope.charDimData = charDimData;
    parentScope = pageScope;
    thisScope.zoom = 1;
    if (thisScope.charDimData.actualX == null) {
        thisScope.clearClicked();
    }
    angular.element('#critRecMeasurementPopUp').modal('show');
}

export default CritRecMeasurementPopUpController;