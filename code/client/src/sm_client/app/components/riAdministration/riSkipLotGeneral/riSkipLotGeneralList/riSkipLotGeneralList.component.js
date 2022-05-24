// LINT_TAG 93A57B6BC4C2DFF78850F8CC63FADF3E82C4C351D3D2EF3D4E6688D039AAD966
'use strict';
import template from './riSkipLotGeneralList.html-modified.js';
import controller from './riSkipLotGeneralList.controller';

let riSkipLotGeneralListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSkipLotGeneralListComponent;
