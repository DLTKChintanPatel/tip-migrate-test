// LINT_TAG 85FECD3BCED8D0D50596DD0617456BD876020F33D322EB308DFF084A881C94DD
'use strict';
import template from './defectCodeQuery.html!text';
import controller from './defectCodeQuery.controller';

let defectCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeQueryComponent;
