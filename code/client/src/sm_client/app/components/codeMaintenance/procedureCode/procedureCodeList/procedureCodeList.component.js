// LINT_TAG 41E1F63A748D4F263A9E8A3AFFAB94D7178B4FDA24354262485E4E05465AC10E
'use strict';
import template from './procedureCodeList.html!text';
import controller from './procedureCodeList.controller';

let procedureCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeListComponent;
