// LINT_TAG CCAAA02343899A7B2B147174929AC41F444FF1E2AF7ABC8152DB3DC48979B6BC
'use strict';
import template from './riMasterRelationSkipLot.html-modified.js';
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
