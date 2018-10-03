// LINT_TAG 59BA0387E2AAD02FE661968D2659E9E6098DF87EF41B0DC6E65010182AC6434F
'use strict';
import template from './standardDisposition.html!text';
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