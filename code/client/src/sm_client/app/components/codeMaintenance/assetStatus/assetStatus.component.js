// LINT_TAG 55136DD99F422C89F36BA077F4E77363F1DD0DBEB242854EAEFBF6DF1718B150
'use strict';
import template from './assetStatus.html!text';
import controller from './assetStatusState.controller';

let assetStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusComponent;