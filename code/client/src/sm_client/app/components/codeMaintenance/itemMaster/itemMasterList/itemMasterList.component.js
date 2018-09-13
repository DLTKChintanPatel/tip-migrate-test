// LINT_TAG 2A96B85C59FF540FE50AA196DDC108D0DB51260DDEFC89BA0FA3D9FEAA52D0E8
'use strict';
import template from './itemMasterList.html!text';
import controller from './itemMasterList.controller';

let itemMasterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterListComponent;
