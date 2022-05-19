// LINT_TAG 5278A87BAEF02F8249009C511028DCA20E0B7D765B940B39E0E2F0CC677DE8FC
'use strict';
import template from './imSetup.html-modified.js';
import controller from './imSetupState.controller';

let imSetupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default imSetupComponent;