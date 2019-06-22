'use strict';

// import 'DevExpress/css/dx.common.css!';
// import '../../../styles/devExTheme.css!';

import template from './pivotGrid.html!text';
import controller from './pivotGrid.controller';

let pivotGridComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			pivotgridcontainer: '=',
			pivotgridconfig: '=',
			pivotchartconfig: '=',
			results: '=',
			lang: '=',
			securitygroups: '=',
			savestate: '=',
			deletestate: '=',
			pagescope: '='
		},
		bindToController: true,
	};
};

export default pivotGridComponent;
