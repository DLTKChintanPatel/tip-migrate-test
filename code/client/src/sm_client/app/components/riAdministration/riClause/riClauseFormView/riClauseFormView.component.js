// LINT_TAG 36B51962A9F2C40CA14232CCAF4241684FB1FD79C42636BFDBE2FFCAA96ECC73
'use strict';
import template from './riClauseFormView.html!text';
import controller from './riClauseFormView.controller';

let riClauseFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseFormViewComponent;
