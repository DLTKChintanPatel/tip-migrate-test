'use strict';

// import 'DevExpress/css/dx.common.css!';
// import '../../../styles/devExTheme.css!';

import template from './treeList.html!text';
import controller from './treeList.controller';

let treeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			treelistcontainer: '=',
			treelistconfig: '=',
			results: '=',
			treelistcolumns: '=',
			treelistcanedit: '=',
			lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default treeListComponent;
