// LINT_TAG A912AA3DE06AA3E289306BDC1416002BD3A7124CAD3167F9FE261E36EB910F7D
'use strict';
import template from './defectLocationList.html!text';
import controller from './defectLocationList.controller';

let defectLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationListComponent;
