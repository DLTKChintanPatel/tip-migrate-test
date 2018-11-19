// LINT_TAG EF95DC3201CC3D7B0739D0EE0B161BEDD6C6534B47920E5D7113A5609016E0F0
'use strict';
import template from './caProcessReportTypeList.html!text';
import controller from './caProcessReportTypeList.controller';

let caProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caProcessReportTypeListComponent;