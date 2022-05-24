// LINT_TAG 387FCF719AAAD0FFD21C33274A81C41F0E6064EF2330FFA93755DC3E385087AE
'use strict';

import template from './globalProductParametersComment.html-modified.js';
import controller from './globalProductParametersComment.controller';

let globalProductParametersCommentComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default globalProductParametersCommentComponent;