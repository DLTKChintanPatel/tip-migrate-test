// LINT_TAG 3BC0B9E3B6937980D54F763A765CEECC00C7B88F8EDC9D8A1DE3E8A901E4F891
'use strict';
import template from './assetClassification.html-modified.js';
import controller from './assetClassification.controller'

let assetClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetClassificationComponent;
