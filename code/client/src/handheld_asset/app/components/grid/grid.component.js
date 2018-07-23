'use strict';
// import 'DevExpress/css/dx.common.css!';
// import '../../../styles/devExTheme.css!';

import template from './grid.html!text';
import controller from './grid.controller';

let gridComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			gridcontainer: '=',
			gridconfig: '=',
			results: '=',
			gridcolumns: '=',
			gridcanedit: '='
		},
		bindToController: true
	};
};

export default gridComponent;
