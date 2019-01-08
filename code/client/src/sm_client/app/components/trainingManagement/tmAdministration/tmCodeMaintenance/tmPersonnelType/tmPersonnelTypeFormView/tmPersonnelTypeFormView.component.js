// LINT_TAG 725184C2BA9FDAB4F394FCDFFBAEEE6466BA58D4453C35D0DA5D361DA2517A39
'use strict';
import template from './tmPersonnelTypeFormView.html!text';
import controller from './tmPersonnelTypeFormView.controller';

let tmPersonnelTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeFormViewComponent;
