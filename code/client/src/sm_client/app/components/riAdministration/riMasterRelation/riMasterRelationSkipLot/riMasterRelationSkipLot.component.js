// LINT_TAG 13CE9AAA33D2F425116AAD668268825C310A4DBCD7DB1FA57D74B03D2CE83BA5
'use strict';
import template from './riMasterRelationSkipLot.html!text';
import controller from './riMasterRelationSkipLot.controller';

let riMasterRelationSkipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationSkipLotComponent;
