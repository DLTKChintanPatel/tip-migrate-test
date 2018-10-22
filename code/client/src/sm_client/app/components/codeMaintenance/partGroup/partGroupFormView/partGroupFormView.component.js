// LINT_TAG CA9F9DF5D3707CF4A36D2DAB2FB1DAF12D58FEF0DED1893C4D5356A6A8A791B
'use strict';
import template from './partGroupFormView.html!text';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;
