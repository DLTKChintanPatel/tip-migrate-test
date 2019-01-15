// LINT_TAG 9688FF961A1416A85BDF0BCDF7A4787A0291BF545BF3485345E82CD84851F2DB
'use strict';
import template from './manufacturerSiteList.html!text';
import controller from './manufacturerSiteList.controller';

let manufacturerSiteListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteListComponent;
