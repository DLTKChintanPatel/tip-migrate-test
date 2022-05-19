// LINT_TAG E670A34FA9CC994D67758C82A0CB8327F1BACCA3DF72E9A6C083DF01FDCC4FA3
'use strict';

import template from './exportImportLog.html-modified.js';
import controller from './exportImportLog.controller';

let exportImportLogComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			onContentReady: '&',
			lang: '<'
		},
		bindToController: true
	};
}

export default exportImportLogComponent;