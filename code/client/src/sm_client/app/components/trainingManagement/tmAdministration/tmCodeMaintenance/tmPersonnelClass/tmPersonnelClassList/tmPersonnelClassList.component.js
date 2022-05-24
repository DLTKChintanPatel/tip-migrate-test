// LINT_TAG 7CBCADCAB4B8A4A79F4E7EC07F77F2AE658F1D4189B4326340E9887A1C41970D
'use strict';
import template from './tmPersonnelClassList.html-modified.js';
import controller from './tmPersonnelClassList.controller';

let tmPersonnelClassListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelClassListComponent;

