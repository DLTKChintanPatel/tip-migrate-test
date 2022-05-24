// LINT_TAG 3ECB5448B284ABBEEC9ADF204E73CB6C7EBA0BF481268740954161529C64E261
'use strict';
import template from './standardDisposition.html-modified.js';
import controller from './standardDisposition.controller';

let standardDispositionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionComponent;