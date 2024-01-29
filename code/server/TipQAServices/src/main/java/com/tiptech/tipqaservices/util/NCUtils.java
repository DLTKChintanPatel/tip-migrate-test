package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.util.StringHelper;

/**
 *
 * Class to hold NC related utility methods
 */
public final class NCUtils {
    /**
     * This is used in the NCLINE* tables to help sort the detail lines into a
     * proper sequence. The tables did not sequence properly when the NCLETTER
     * went from 'A'..'Z' and then rolled to 'AA'..'AZ','BA'..'BZ', etc. WE
     * PROBABLY need to keep this odd function implementation for backwards
     * compatibility with Legacy.
     * 
     * function ConvertTypeToInt(sType: string): integer;
     *   begin
     *     sType  := Trim(sType);
     *     Result := 0;
     *    case Length(sType) of
     *       0: Exit;
     *       1: Result := Ord(sType[1]);
     *       2: Result := (Ord(sType[1]) * 100) + Ord(sType[2]);
     *       3: Result := (Ord(sType[1]) * 100) + (Ord(sType[2]) * 100) + Ord(sType[3]); //21426
     *       4: Result := (Ord(sType[1]) * 100) + (Ord(sType[2]) * 100) + (Ord(sType[3]) * 100) + Ord(sType[4]); //21426
     *     end;
     *   end;
     *
     * @param ncLetter
     * @return
     */
    public static int convertNcLetterToInt(String ncLetter) {
        if(StringHelper.isNullorEmpty(ncLetter)) {
            throw new IllegalArgumentException("The argument provided is invalid. NCLetter: "+ncLetter);
        }
        int result = 0;
        ncLetter = ncLetter.trim();
        int ncLetterLength = ncLetter.length();
        
        for (int i=1; (i <= ncLetterLength); i++) {
            if (i == ncLetterLength) {
                result += ((int)ncLetter.charAt(i-1));
            } else {
                result += (((int)ncLetter.charAt(i-1))*100);
            }
        }
        return result;
    }
    
    /**
     * This method performs a string comparison of the given arguments - letter 1 and letter 2.
     * 
     * @param letter1
     * @param letter2
     * @return 0 if the strings are equal, Positive number if letter1 > letter2 or a negative number
     */
    public static int compareRevLetter(String letter1, String letter2) {
        
        if((StringHelper.isNullorEmpty(letter1)) || (StringHelper.isNullorEmpty(letter2))) {
            
            throw new IllegalArgumentException(
                    "The argument provided is invalid. Letter1: "+letter1+", Letter2: "+letter2);
        }
        letter1 = letter1.trim();
        letter2 = letter2.trim();
        
        return (letter1.compareTo(letter2));
    }
}
