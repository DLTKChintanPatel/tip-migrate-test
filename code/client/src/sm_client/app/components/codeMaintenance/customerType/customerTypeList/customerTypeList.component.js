// LINT_TAG 912F6DAF15661230FCCDAC0DDE202BADE9CFE8854493965ECD0FEFE0FF14B20A
'use strict';
import template from './customerTypeList.html!text';
import controller from './customerTypeList.controller';

let customerTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeListComponent;
