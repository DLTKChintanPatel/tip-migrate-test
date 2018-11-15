// LINT_TAG 201FCF819E3D3B063ADDA4FFF22CDFB832A5720D7217B0D89A1DF041C8D5BDEA
'use strict';
import template from './assetStatusFormView';
import controller from './assetStatusFormView.controller';

let assetStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusFormViewComponent;
