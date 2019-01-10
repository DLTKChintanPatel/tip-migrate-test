// LINT_TAG 764B67C345CCA0562FCA98143C805718A2D518B549315318437374A06EDFC78F
'use strict';
import template from './sampleMethodList.html!text';
import controller from './sampleMethodList.controller';

let sampleMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodListComponent;
