// LINT_TAG 1106FBDBA00A6ADDC48997D28784349B2E2183B316EC5D8D3EA2BCF88052FA9A
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLettersExt;

public class GSampleLetterMigrationDTO {
    GSampleLetters gSampleLetters;
    GSampleLettersExt gSampleLettersExt;

    public GSampleLetters getgSampleLetters() {
        return gSampleLetters;
    }

    public void setgSampleLetters(GSampleLetters gSampleLetters) {
        this.gSampleLetters = gSampleLetters;
    }

    public GSampleLettersExt getgSampleLettersExt() {
        return gSampleLettersExt;
    }

    public void setgSampleLettersExt(GSampleLettersExt gSampleLettersExt) {
        this.gSampleLettersExt = gSampleLettersExt;
    }
}
