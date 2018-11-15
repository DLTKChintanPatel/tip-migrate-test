// LINT_TAG 7044E44400189941FF419213F0B5CA9DE7AFAEF18761D453B0747CE1A6FAC043
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

//insert code here
class CommodityToCommonRelation extends ComponentController {
    constructor ( name, dataService, amcommoditytocommonrelationdomain, amCommodityToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = amcommoditytocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.amCommodityToCommonRelationService = amCommodityToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
    }

    setRecord ( record, scope ) {
        this.domain.setCurrentCommodityCodeData(record);
        this.relationScope.$broadcast( 'COMMODITY_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 && this.domain.currentRecordIndex < this.domain.commodityListForUI.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.commodityListForUI && this.domain.commodityListForUI.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.commodityListForUI.length - 1;
            this.setRecord( this.domain.commodityListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default CommodityToCommonRelation;
