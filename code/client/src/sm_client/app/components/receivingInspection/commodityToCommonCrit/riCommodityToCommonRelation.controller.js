// LINT_TAG 3F9E7625B6F177B22CEEDD153CC93D6DFD3F6AABB933CB93F164203F836B1B8F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

//insert code here
class CommodityToCommonRelation extends ComponentController {
    constructor ( name, dataService, ricommoditytocommonrelationdomain, riCommodityToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = ricommoditytocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.riCommodityToCommonRelationService = riCommodityToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

        $scope.$on( 'tip:logout', () => {
            $log.info( "riCommodityToCommon tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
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

    allowPrev() {
        return this.domain.commodityListForUI && this.domain.commodityListForUI.length && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.commodityListForUI && this.domain.commodityListForUI.length && this.domain.currentRecordIndex < (this.domain.commodityListForUI.length - 1);
    }
}

export default CommodityToCommonRelation;
