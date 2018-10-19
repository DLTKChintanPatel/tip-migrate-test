// LINT_TAG C02A63C56BAFC40D0147A718B895A89BB7F8BBEC81294C921E6C5911E9BEB364
'use strict';
import template from './factoryCodeList.html!text';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;
