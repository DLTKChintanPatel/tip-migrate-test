// LINT_TAG 4AE6C525DFD14B9B923487237A5CAAC128664AB8994300C40CBF6E379C9288BF
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.RiSerialsDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialNumbersRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialNumbersResponseDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.ImmutableTriple;
import org.apache.commons.lang3.tuple.Triple;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Service( value = "SerialNumberRangeService" )
public class SerialNumberRangeService {

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private RiSerialsDAO riSerialsDAO;

    @Autowired
    private SerialService serialService;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UtilDAO utilDAO;

    private boolean isSuccessful;
    private String errMessage;
    private Integer messageCode;
    private String messageText;
    private String errorSerial;
    private String errorPattern;
    
    public List<String> checkSpecialCharacters( Pattern specialPat, List<String> serials ) {
        List<String> rejects = new ArrayList<>();
        for ( String sn : serials ) {
            Matcher m = specialPat.matcher( sn );
            if ( m.find() ) {
                rejects.add(sn);
            }
        }
        return rejects;
    }
    
    public SerialNumberRangeResponseDTO getSerialNumberList ( SerialNumberRangeRequestDTO requestDTO ) {
        isSuccessful = true;
        errMessage = "";
        messageCode = 0;
        messageText = "";

        List<String> serials = null;
        SerialNumberRangeResponseDTO responseDTO = new SerialNumberRangeResponseDTO();

        //
        if ( isNullorEmpty( requestDTO.getStartingSerial() ) && isNullorEmpty( requestDTO.getEndingSerial() ) ) {
            isSuccessful = false;
            messageCode = 5;
            errMessage = "Invalid SerialRange request : no Starting or Ending Serial";
        } else {
            if ( isNullorEmpty( requestDTO.getSerialPattern() ) ) {
                serials = getSerialNoPattern( requestDTO, null );
            } else {
                serials = getSerialWithPattern( requestDTO, null );
            }
        }

        if ( isSuccessful ) {
            responseDTO.setSerialNumbers( serials );
        } else {
            responseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            responseDTO.setMessage( errMessage );
            responseDTO.setMessageCode( messageCode );
            responseDTO.setMessageText( messageText );
        }

        return responseDTO;
    }
    
    @Transactional
    public ValidateSerialNumbersResponseDTO validateSerialNumbers(ValidateSerialNumbersRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        return validateSerialNumbers(session, req);
    }
    
    public ValidateSerialNumbersResponseDTO validateSerialNumbers ( Session session, ValidateSerialNumbersRequestDTO req ) {
        isSuccessful = true;
        errMessage = "";
        messageCode = 0;
        messageText = "";
        errorSerial = null;
        errorPattern = null;

        List<String> serials = null;
        ValidateSerialNumbersResponseDTO response = new ValidateSerialNumbersResponseDTO();

        // get special character handling, if any
        String busUnit = req.getBusinessUnit();
        if ( StringUtils.isEmpty( busUnit ) && userInfo != null ) {
            busUnit = userInfo.getBusinessUnit();
        }
        GBusinessUnit gBusUnit = null;
        if ( businessUnitDAO != null ) {
            gBusUnit = businessUnitDAO.getGBusinessUnit( busUnit, session );
        }
        Pattern specialPat = null;
        String specialChars = null;
        GItemMaster part = null;
        
        List<String> buList = businessUnitService.getBusinessUnitList( session, busUnit );
        
        if ( StringUtils.isNotEmpty( req.getPartNumber() ) ) {
            part = itemDAO.getItemMaster( req.getPartNumber(), buList, session );
        }
//        
//        GItemMaster itemFamily = new GItemMaster();
//        if(!isNull(part)) {
//            BeanUtils.copyProperties(part, itemFamily);
//            if(!isNull(part.getPartFamily())) {
//                itemFamily = itemDAO.getPartFamily(part.getPartFamily(), buList);
//            }
//        }

        if ( gBusUnit != null && "T".equals( gBusUnit.getActivateSnSpecialChars() ) && StringUtils.isNotEmpty( gBusUnit.getSpecialCharacters() ) ) {
            boolean specialCheck = true;
            if ( !isNull(part) && "T".equals( part.getAllowSnSpecialChars() ) ) {
                specialCheck = false;
            }
            if ( specialCheck ) {
                specialChars = gBusUnit.getSpecialCharacters();
                specialPat = serialService.getRegexFromCommaString( specialChars );
            }
        }

        //
        serials = req.getSerialNumbers();

        // serial special char check
        if (specialPat != null) {
            List<String> res = checkSpecialCharacters(specialPat, serials);
            if (!res.isEmpty()) {
                for (String s : res) {
                    serials.remove(s);
                }
            }
        }
        
        if (isSuccessful) {
            for (String serial : serials) {
                if (serial.length() > 40) {
                    errMessage = "SERIAL_IS_TOO_LONG";
                    messageCode = 0;
                    messageText = errMessage;
                    errorSerial = serial;
                    errorPattern = null;
                    isSuccessful = false;
                    break;
                }
            }
        }
        
//        if (isSuccessful && !isNullorEmpty(itemFamily.getPatternNumber())) {
//            for (String serial : serials) {
//                if (!serialPatternMatch(itemFamily.getPatternNumber(), serial)) {
//                    errMessage = "SERIAL_DOES_NOT_MATCH_PATTERN";
//                    messageCode = 0;
//                    messageText = errMessage;
//                    errorSerial = serial;
//                    errorPattern = itemFamily.getPatternNumber();
//                    isSuccessful = false;
//                    break;
//                }
//            }
//        }
        
        if (isSuccessful && !isNullorEmpty(req.getSerialPattern())) {
            for (String serial : serials) {
                if (!serialPatternMatch(req.getSerialPattern(), serial)) {
                    errMessage = "SERIAL_DOES_NOT_MATCH_PATTERN";
                    messageCode = 0;
                    messageText = errMessage;
                    errorSerial = serial;
                    errorPattern = req.getSerialPattern();
                    isSuccessful = false;
                    break;
                }
            }
        }
        if (isSuccessful && ( isNull(req.getQuantity()) || (req.getQuantity() >= 0 && serials.size() + req.getPreexistSerialNumbers().size() > req.getQuantity()) )) {
            errMessage = "SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY";
            messageCode = 0;
            messageText = errMessage;
            isSuccessful = false;
        }

        if (isSuccessful && !"N".equals(req.getCheckDupPnSn()) && !isNullorEmpty(req.getModuleType())) {
            validateDuplicateSerial(session, serials, req);
        }

        if ( isSuccessful ) {
            response.setSerialNumbers( serials );
        } else {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            response.setMessage( errMessage );
            response.setMessageCode( messageCode );
            response.setMessageText( messageText );
            response.setErrorSerial( errorSerial );
            response.setErrorPattern( errorPattern );
        }

        return response;
    }

    @Transactional
    public SerialNumberRangeResponseDTO getSerialNumberRangeAuto ( SerialNumberRangeRequestDTO requestDTO ) {
        Session session = sessionFactory.getCurrentSession();
        return getSerialNumberRange(session, requestDTO, true);
    }
    
    @Transactional
    public SerialNumberRangeResponseDTO getSerialNumberRange ( SerialNumberRangeRequestDTO requestDTO ) {
        Session session = sessionFactory.getCurrentSession();
        return getSerialNumberRange(session, requestDTO, false);
    }

    public SerialNumberRangeResponseDTO getSerialNumberRange ( Session session, SerialNumberRangeRequestDTO requestDTO, boolean isAutoGenerateSerial ) {
        isSuccessful = true;
        errMessage = "";
        messageCode = 0;
        messageText = "";

        List<String> serials = new ArrayList<>();
        SerialNumberRangeResponseDTO responseDTO = new SerialNumberRangeResponseDTO();

        // get special character handling, if any
        String busUnit = requestDTO.getBusinessUnit();
        if ( StringUtils.isEmpty( busUnit ) && userInfo != null ) {
            busUnit = userInfo.getBusinessUnit();
        }
        GBusinessUnit gBusUnit = null;
        if ( businessUnitDAO != null ) {
            gBusUnit = businessUnitDAO.getGBusinessUnit( busUnit, session );
        }
        Pattern specialPat = null;
        String specialChars = null;

        if ( (requestDTO.getActivateSnSpecialChars() == null && gBusUnit != null && "T".equals( gBusUnit.getActivateSnSpecialChars() ) && StringUtils.isNotEmpty( gBusUnit.getSpecialCharacters() ))
            || (Boolean.TRUE.equals(requestDTO.getActivateSnSpecialChars()) && StringUtils.isNotEmpty( requestDTO.getSpecialCharacters() ))) {
            boolean specialCheck = true;
            if ( StringUtils.isNotEmpty( requestDTO.getPartNumber() ) ) {
                List<String> buList = businessUnitService.getBusinessUnitList( session, busUnit );
                GItemMaster part = itemDAO.getItemMaster( requestDTO.getPartNumber(), buList, session );
                if ( part != null && "T".equals( part.getAllowSnSpecialChars() ) ) {
                    specialCheck = false;
                }
            }
            if ( specialCheck ) {
                specialChars = requestDTO.getActivateSnSpecialChars() != null ? requestDTO.getSpecialCharacters() : gBusUnit.getSpecialCharacters();
                specialPat = serialService.getRegexFromCommaString( specialChars );
            }
        }

        //
        if ( isNullorEmpty( requestDTO.getStartingSerial() ) && isNullorEmpty( requestDTO.getEndingSerial() ) ) {
            isSuccessful = false;
            messageCode = 5;
            errMessage = "Invalid SerialRange request : no Starting or Ending Serial";
        } else {
            getUniqueSerials(session, serials, requestDTO, specialPat, isAutoGenerateSerial);
        }
        if (!serials.isEmpty() && requestDTO.isCheckEndingSnOfItemMasterExceeded() && !isNullorEmpty(requestDTO.getEndingSnOfItemMaster())) {
            String lastSn = serials.get(serials.size() - 1);
            List<String> comparableStrings = Arrays.asList(lastSn, requestDTO.getEndingSnOfItemMaster());
            comparableStrings.sort(utilDAO.naturalOrderingForAlphanumericStrings());
            // If the Item Master's Ending SN is not present in the last index of the sorted list then Serial Number has exceeded the Item Master's Ending SN.
            if (!requestDTO.getEndingSnOfItemMaster().equals(comparableStrings.get(comparableStrings.size() - 1))) {
                serials.clear();
                isSuccessful = false;
                messageCode = 1;
                errMessage = "SN_MET_ENDING_SN_THRESHOLD";
            }
        }

        if (isSuccessful) {
            for (String serial : serials) {
                if (serial.length() > 40) {
                    errMessage = "SERIAL_IS_TOO_LONG";
                    messageCode = 0;
                    messageText = errMessage;
                    errorSerial = serial;
                    errorPattern = null;
                    isSuccessful = false;
                    break;
                }
            }
        }


        if ( isSuccessful ) {
            responseDTO.setSerialNumbers( serials );
        } else {
            responseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            responseDTO.setMessage( errMessage );
            responseDTO.setMessageCode( messageCode );
            responseDTO.setMessageText( messageText );
        }

        return responseDTO;
    }

    public static void main(String[] args) {
        SerialNumberRangeService service = new SerialNumberRangeService();
        List<String> serials = new Vector<>();
        Pattern specialPat = null;
        SerialNumberRangeRequestDTO requestDTO = new SerialNumberRangeRequestDTO();
        requestDTO.setSerialPattern("^^^-######");
        requestDTO.setEndingSerial("MWI-999999");
        requestDTO.setStartingSerial("MWI-000001");
        service.getUniqueSerials(null, serials, requestDTO, specialPat, true);
    }

    public void getUniqueSerials(Session session, List<String> serials, SerialNumberRangeRequestDTO requestDTO, Pattern specialPat, boolean isAutoGenerateSerial) {
        if ( isNullorEmpty( requestDTO.getSerialPattern() ) ) {
            List<String> tempSerials = getSerialNoPattern( requestDTO, session );
            serials.addAll(tempSerials);
        } else {
            List<String> tempSerials = getSerialWithPattern( requestDTO, session );
            serials.addAll(tempSerials);
        }

        // serial special char check
        if ( specialPat != null ) {
            List<String> res = checkSpecialCharacters( specialPat, serials );
            if ( !res.isEmpty() ) {
                for ( String s : res ) {
                    serials.remove( s );
                }
            }
        }

        if (serials.size() > 1 && requestDTO.isRemoveStarting()) {
            serials.remove(0);
        }

        if ( isSuccessful && !"N".equals( requestDTO.getCheckDupPnSn() ) && !isNullorEmpty( requestDTO.getModuleType() ) ) {
            List<String> duplicateSerials = new ArrayList<>();
            validateDuplicateSerial( session, serials, requestDTO, duplicateSerials );

            if(isAutoGenerateSerial && !duplicateSerials.isEmpty()) {
                requestDTO.setStartingSerial(serials.get(serials.size() - 1));
                requestDTO.setRemoveStarting(true);
                requestDTO.setQuantity(duplicateSerials.size()+1);

                serials.removeAll(duplicateSerials);
                List<String> newSerialsToReplace = new ArrayList<>();

                isSuccessful = true;
                errMessage = "";
                messageCode = 0;
                messageText = "";
                getUniqueSerials(session, newSerialsToReplace, requestDTO, specialPat, isAutoGenerateSerial);
                serials.addAll(newSerialsToReplace);
            }

        }
    }

    // Serial Numbers without Pattern
    //
    //Examples:
    //   SAMPLE START and END SN     EXPLANATION
    //   -----------------------     ---------------------
    //   ABC100 to ABC120            Totally Alpha prefix with no suffix, 100 TO 120 will increment.
    //   100ABC to 120ABC            Totally Alpha suffix with no prefix. 100 TO 120 will increment.
    //   1ABC100 to 1ABC120          Mixed Character Prefix. 100 to 120 will increment.
    //   1ABC1 to 1ABC20             Mixed Character Prefix.  1 to 20 will increment. As 1ABC1,1ABC2, 1ABC3, 1ABC4 etc.
    //   1ABC100ABC to 1ABC120ABC    Mixed Character Prefix with Totally Alpha Suffix. 100 TO 120 will increment.
    //   1ABC1001ABC to 1ABC1201ABC  A Mixed Character Suffix will not work and this example will need a pattern
    //   100A1 to 120A1              A Mixed Character Suffix will not work and this example will need a pattern
    //   TIPQAABC                    All Alpha Serial number pattern (with no numeric values)
    //
    //Rules:
    //  If it ends with a number
    //     - the end down to 1st nonNumeric may be the numeric portion
    //         - Do these match? if so, continue to the next numeric char, this is the suffix
    //  If it starts with a number
    //     - the start up to 1st nonNumeric may be the numeric portion
    //         - Do these match? if so, continue to the next numeric char, this is the prefix
    //  Mid numeric portions must have the same length
    private List<String> getSerialNoPattern ( SerialNumberRangeRequestDTO requestDTO, Session session ) {
        List<String> serials = new ArrayList<>();
        StringBuilder patternEnd = new StringBuilder();
        String startingSn = requestDTO.getStartingSerial();
        String endingSn = requestDTO.getEndingSerial();
        Integer quantity = requestDTO.getQuantity();
        char s;

        // Only 1 SN and no pattern, ignore qty and return the SN
//        if (!startingSn.isEmpty() && endingSn.isEmpty()) {
        if ( StringUtils.isNotEmpty( startingSn ) && StringUtils.isEmpty( endingSn ) ) {
            serials.add( startingSn );
        } else if ( StringUtils.isEmpty( startingSn ) && StringUtils.isNotEmpty( endingSn ) ) {
            serials.add(endingSn);
        } else {
            // Check if both serial numbers are pure integers with different lengths first
            boolean intRange = false;
            String originalStartingSn = startingSn;
            String originalEndingSn = endingSn;
            String patternPrefix = "";

            if ( StringHelper.isValidInteger(startingSn) && StringHelper.isValidInteger(endingSn) && startingSn.length() != endingSn.length()) {
                intRange = true;
            }

            // If not pure integers, try to find common prefix to handle cases like KK9 to KK11
            if (!intRange && startingSn.length() != endingSn.length()) {
                // Find common prefix by comparing characters from the start
                int commonPrefixLength = 0;
                int minLength = Math.min(startingSn.length(), endingSn.length());
                for (int i = 0; i < minLength; i++) {
                    if (startingSn.charAt(i) == endingSn.charAt(i)) {
                        commonPrefixLength++;
                    } else {
                        break;
                    }
                }

                // If we found a common prefix, check if the remaining parts are integers with different lengths
                if (commonPrefixLength > 0) {
                    patternPrefix = startingSn.substring(0, commonPrefixLength);
                    String tempStartingSn = startingSn.substring(commonPrefixLength);
                    String tempEndingSn = endingSn.substring(commonPrefixLength);

                    // Check if remaining parts after prefix are integers with different lengths
                    if (StringHelper.isValidInteger(tempStartingSn) && StringHelper.isValidInteger(tempEndingSn)
                        && tempStartingSn.length() != tempEndingSn.length()) {
                        intRange = true;
                        startingSn = tempStartingSn;
                        endingSn = tempEndingSn;
                    } else if (!intRange && tempStartingSn.length() != tempEndingSn.length()) {
                        // After stripping prefix, check for common suffix (e.g., "9KK" to "11KK")
                        int commonSuffixLength = 0;
                        int minLen = Math.min(tempStartingSn.length(), tempEndingSn.length());
                        for (int i = 1; i <= minLen; i++) {
                            if (tempStartingSn.charAt(tempStartingSn.length() - i) == tempEndingSn.charAt(tempEndingSn.length() - i)
                                && !Character.isDigit(tempStartingSn.charAt(tempStartingSn.length() - i))) {
                                commonSuffixLength++;
                            } else {
                                break;
                            }
                        }

                        // If we found a common suffix, check if remaining parts are integers with different lengths
                        if (commonSuffixLength > 0) {
                            String afterPrefixSuffix1 = tempStartingSn.substring(0, tempStartingSn.length() - commonSuffixLength);
                            String afterPrefixSuffix2 = tempEndingSn.substring(0, tempEndingSn.length() - commonSuffixLength);

                            if (StringHelper.isValidInteger(afterPrefixSuffix1) && StringHelper.isValidInteger(afterPrefixSuffix2)
                                && afterPrefixSuffix1.length() != afterPrefixSuffix2.length()) {
                                intRange = true;
                                // Build patternEnd from the detected suffix
                                patternEnd.append(tempStartingSn.substring(tempStartingSn.length() - commonSuffixLength));
                                // Use the stripped values (without suffix)
                                startingSn = afterPrefixSuffix1;
                                endingSn = afterPrefixSuffix2;
                            }
                        }
                    }
                } else if (!intRange && startingSn.length() != endingSn.length()) {
                    // No common prefix, check for common suffix only (e.g., "9KK" to "11KK")
                    int commonSuffixLength = 0;
                    int minLen = Math.min(startingSn.length(), endingSn.length());
                    for (int i = 1; i <= minLen; i++) {
                        if (startingSn.charAt(startingSn.length() - i) == endingSn.charAt(endingSn.length() - i)
                            && !Character.isDigit(startingSn.charAt(startingSn.length() - i))) {
                            commonSuffixLength++;
                        } else {
                            break;
                        }
                    }

                    // If we found a common suffix, check if remaining parts are integers with different lengths
                    if (commonSuffixLength > 0) {
                        String afterSuffix1 = startingSn.substring(0, startingSn.length() - commonSuffixLength);
                        String afterSuffix2 = endingSn.substring(0, endingSn.length() - commonSuffixLength);

                        if (StringHelper.isValidInteger(afterSuffix1) && StringHelper.isValidInteger(afterSuffix2)
                            && afterSuffix1.length() != afterSuffix2.length()) {
                            intRange = true;
                            // Build patternEnd from the detected suffix and update the serial numbers
                            patternEnd.append(startingSn.substring(startingSn.length() - commonSuffixLength));
                            startingSn = afterSuffix1;
                            endingSn = afterSuffix2;
                        }
                    }
                }
            }

            // Only enforce same length requirement for non-integer serial numbers
            if (!intRange && startingSn.length() != endingSn.length()) {
                errMessage = "STARTING_AND_ENDING_SERIAL_NUMBERS_NEED_TO_BE_THE_SAME_LENGTH";
                isSuccessful = false;
                messageCode = 0;
            } else {
                // We need to figure out ending commonality and create a psuedo pattern to increment numeric
                // Only do this if we haven't already detected and stripped suffix in early phase
                if (patternEnd.length() == 0) {
                    for ( int i = startingSn.length() - 1; i > 0; i-- ) {
                        s = startingSn.charAt( i );
                        if ( s == endingSn.charAt( i ) && !Character.isDigit( s ) ) {
                            patternEnd.insert( 0, s );
                        } else {
                            break;
                        }
                    }

                    if ( patternEnd.length() > 0 ) {
                        startingSn = startingSn.substring( 0, ( startingSn.length() - patternEnd.length() ) );
                    }
                }

                // Re-check intRange for cases where lengths are equal but became different after suffix removal
                if (!intRange && StringHelper.isValidInteger(startingSn) && StringHelper.isValidInteger(endingSn) && startingSn.length() != endingSn.length()) {
                    intRange = true;
                }

                serials = getSerialNumbers( startingSn, originalEndingSn, quantity, patternPrefix, patternEnd.toString(), intRange, requestDTO, session );

                if (serials.isEmpty()) {
                    isSuccessful = false;
                    messageCode = 4;
                    errMessage = "SERIAL_ALREADY_EXISTS";
                    return serials;
                }

                String lastSn = serials.get(serials.size() - 1);
                if (!isNullorEmpty(originalEndingSn) && !lastSn.equals(originalEndingSn)) {
                    isSuccessful = false;
                    if (serials.size() == 1000) {
                        errMessage = "START_END_SERIAL_INVALID";
                        messageCode = 0;
                    } else {
                        messageCode = 1;
                        messageText = lastSn;
                        errMessage = "Ending Serial Number does not match expected value of " + lastSn;
                    }
                    serials.clear();
                }
            }

        }

        return serials;
    }

    // Serial Numbers with a Pattern
    //
    //For our first phase we need to support:
    //   # = a numeric position
    //   ^ = an alpha position
    //   ? = numeric of 1 or more positions
    //   A-Z, 0-9, - = literal alpha character
    //   0-9 = literal numeric character
    //
    //Pattern Examples:
    //  PATTERN FORMAT    SERIAL #s         EXPLANATION
    //  --------------    ---------------   ---------------
    //  ^^###             DJ505             Any 2 alpha characters are acceptable in position
    //  D^###             DJ505             D is forced in position 1 -  the second alpha can vary
    //  4^^###            4DJ505            4 is forced as the first character followed by any 2 alpha characters
    //  4^^###4D          4DJ5144D          the serial number DJ514 is surrounded by hard coded numeric and alpha characters.
    //  ##^^              10AY to 10BC      Pattern Serial Generations always work from right to left  (Alpha) 10AY, 10AZ, 10BA, 10BB, 10BC
    //  ^^##              AA10 to AA13      Pattern Serial Generations always work from right to left  (Numeric) AA10. AA11, AA12, AA13
    //  SN?               SN95 to SN105     Sequence of numbers where the ending serial number has more numeric characters than the starting serial number.
    //                                      SN95 to SN105 will propagate a list as SN95, SN96, SN97, SN98, SN99, SN100, SN101, SN102, SN103, SN104, SN105
    //  AA-###            AA-101            Example of hard-coded with special characters (dash in-between hard-coded alpha and numbers).
    //  ^^^^-^^-##        TQA-SN-01         Sequence of alpha numeric characters that are divided by more than one (hard-coded) separator.
    //  SN?-AA            SN95-AA to SN105-AA   Sequence of numbers where the ending serial number has more numeric characters than the starting serial number.
    //                                      SN95-AA to SN105-AA will propagate a list as SN95-AA, SN96-AA, SN97-AA, SN98-AA, SN99-AA, SN100-AA, SN101-AA, SN102-AA, SN103-AA, SN104-AA, SN105-AA
    @SuppressWarnings( "empty-statement" )
    private List<String> getSerialWithPattern ( SerialNumberRangeRequestDTO requestDTO, Session session ) {
        List<String> serials = new ArrayList<>();
        String prefix;
        String suffix;
        String midstr;
        int s;
        int e = 0;
        boolean intRange = false;
        String snPattern = requestDTO.getSerialPattern();
        String startingSn = requestDTO.getStartingSerial();
        String endingSn = requestDTO.getEndingSerial();
        Integer quantity = requestDTO.getQuantity();

        if ( !isNullorEmpty( startingSn ) && !serialPatternMatch( snPattern, startingSn ) ) {
            isSuccessful = false;
            messageCode = 2;
            errMessage = "Starting Serial does not match pattern. ";
            return serials;
        }

        if ( !isNullorEmpty( endingSn ) && !serialPatternMatch( snPattern, endingSn ) ) {
            isSuccessful = false;
            messageCode = 3;
            errMessage = "Ending Serial does not match pattern. ";
            return serials;
        }

        if ( !isNullorEmpty( startingSn ) && isNullorEmpty( endingSn ) && quantity <= 0 ) {
            // Only Stargin SN and pattern passed, return the SN
            serials.add( startingSn );
        } else if ( isNullorEmpty( startingSn ) && !isNullorEmpty( endingSn ) ) {
            // Only Ending SN and pattern passed, ignore qty and return the SN
            serials.add( endingSn );
        } else {
            // We need to remove pattern prefix & suffix, and increment remainder
            //  To do this we need to:
            //   - find the 1st and last instance of pattern variables,
            //   - remove the prefix & suffix from the starting serial
            //   - increment the remaining value
            //   - add prefix & suffix back to the range of SN's
            //   - compare # returned to ensure we found the correct quantity
//            System.out.println(" Search: " + snPattern);

            Triple<String, String, String> snPatternAndSns = insertDates(snPattern, startingSn, endingSn, dateUtils.getCurrentUTCDate());
            snPattern = snPatternAndSns.getLeft();
            startingSn = snPatternAndSns.getMiddle();
            endingSn = snPatternAndSns.getRight();

            // need to deal with the ? pattern, which means a range of numbers.. ie. ? = 1 to 999 etc
            // if found we can exclude other items. using variable length numbers makes the rest of the pattern options useless
            s = snPattern.indexOf( "?" );
            if ( s > -1 ) {
                e = ( startingSn.length() - snPattern.length() ) + ( s + 1 ); // SN could be longer than pattern, need the offset
                intRange = true;
            } else {
                Matcher matcher = Pattern.compile( "[\\^#]" ).matcher( snPattern );
                while ( matcher.find() ) {
                    s = ( s > -1 ) ? Integer.min( s, matcher.start() ) : matcher.start();
                    e = Integer.max( s, matcher.end() );
                }
            }

            prefix = startingSn.substring( 0, s );
            suffix = startingSn.substring( e, startingSn.length() );
            midstr = startingSn.substring( s, e );

            serials = getSerialNumbers( midstr, endingSn, quantity, prefix, suffix, intRange, requestDTO, session );

            if (serials.isEmpty()) {
                isSuccessful = false;
                messageCode = 4;
                errMessage = "SERIAL_ALREADY_EXISTS";
                return serials;
            }

            String lastSn = serials.get(serials.size() - 1);
            if (!isNullorEmpty(endingSn) && !lastSn.equals(endingSn)) {
                serials.clear();
                isSuccessful = false;
                messageCode = 1;
                messageText = lastSn;
                errMessage = "Ending Serial Number does not match expected value of " + lastSn;
            }

        }

        return serials;
    }

    public Triple<String, String, String> insertDates(String snPattern, String startingSn, String endingSn, Date now) {
        StringBuilder sbSnPattern = new StringBuilder();
        StringBuilder sbStartingSn = new StringBuilder();
        StringBuilder sbEndingSn = !isNull(endingSn) ? new StringBuilder() : null;
        int index;
        while((index = snPattern.indexOf("\\")) != -1) {
            if (index > startingSn.length() || (!isNullorEmpty(endingSn) && index > endingSn.length())) {
                break;
            }
            sbSnPattern.append(snPattern.substring(0, index));
            sbStartingSn.append(startingSn.substring(0, index));
            snPattern = snPattern.substring(index);
            startingSn = startingSn.substring(index);
            if(!isNullorEmpty(endingSn)) {
                sbEndingSn.append(endingSn.substring(0, index));
                endingSn = endingSn.substring(index);
            }
            boolean found = false;
            if(snPattern.length() >= 5 && "\\YYYY".equals(snPattern.substring(0, 5))) {
                DateFormat df = new SimpleDateFormat("yyyy");
                String year = df.format(now);
                sbSnPattern.append(year);
                sbStartingSn.append(year);
                snPattern = snPattern.substring(5);
                startingSn = startingSn.substring(4);
                if(!isNullorEmpty(endingSn)) {
                    sbEndingSn.append(year);
                    endingSn = endingSn.substring(4);
                }
                found = true;
            }
            if(!found && snPattern.length() >= 3) {
                if("\\YY".equals(snPattern.substring(0, 3))) {
                    DateFormat df = new SimpleDateFormat("yy");
                    String year = df.format(now);
                    sbSnPattern.append(year);
                    sbStartingSn.append(year);
                    snPattern = snPattern.substring(3);
                    startingSn = startingSn.substring(2);
                    if(!isNullorEmpty(endingSn)) {
                        sbEndingSn.append(year);
                        endingSn = endingSn.substring(2);
                    }
                    found = true;
                } else if("\\MM".equals(snPattern.substring(0, 3))) {
                    DateFormat df = new SimpleDateFormat("MM");
                    String month = df.format(now);
                    sbSnPattern.append(month);
                    sbStartingSn.append(month);
                    snPattern = snPattern.substring(3);
                    startingSn = startingSn.substring(2);
                    if(!isNullorEmpty(endingSn)) {
                        sbEndingSn.append(month);
                        endingSn = endingSn.substring(2);
                    }
                    found = true;
                }
            }
            if(!found) {
                sbSnPattern.append("\\");
                sbStartingSn.append("\\");
                snPattern = snPattern.substring(1);
                startingSn = startingSn.substring(1);
                if(!isNullorEmpty(endingSn)) {
                    sbEndingSn.append("\\");
                    endingSn = endingSn.substring(1);
                }
            }
        }
        sbSnPattern.append(snPattern);
        sbStartingSn.append(startingSn);
        if(!isNullorEmpty(endingSn)) {
            sbEndingSn.append(endingSn);
        }
        return new ImmutableTriple<String, String, String>(sbSnPattern.toString(), sbStartingSn.toString(), !isNull(sbEndingSn) ? sbEndingSn.toString() : null);
    }

    public boolean validateWoSnPattern(String snPattern) {
        // The Dash Number needs to be able to increment the dash number value. Example: SN###
        // Will end up being concatenation of WO and Dash Number
        String[] pattern = snPattern.split("#", 2);
        return pattern.length == 2 && pattern[1].matches("[#]+") && pattern[1].length() >= 2;
    }

    public boolean serialPatternMatch ( String snPattern, String serialNumber ) {
        boolean serialPassed = true;
        int pos = 0;
        char[] pattern = snPattern.toUpperCase().toCharArray();
        char[] serial = serialNumber.toUpperCase().toCharArray();

        if(serialNumber.length() != snPattern.length() && !snPattern.contains("?") && !snPattern.contains("\\")) { // DDD: might need refactoring. Do not have time to do that 9/21/18
            serialPassed = false;
        }
        else{
            OUTER:
            for ( int i = 0; i <= pattern.length - 1; i++ ) {
                if ( serial.length < pos ) {
                    serialPassed = false;
                    break;
                }

                switch ( pattern[i] ) {
                    case '#': // numeric character expected
                        if ( !Character.isDigit( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '^': // alpha character expected
                        if ( !Character.isLetter( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '?': // numeric range 1-n expected
                        if ( !Character.isDigit( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        } else {
                            for ( int x = pos; x <= serial.length - 1; x++ ) {
                                if ( ( serial.length <= pos + 1 ) || !Character.isDigit( serial[pos + 1] ) ) {
                                    break;
                                }
                                pos++;
                            }
                        }
                        break;
                    case '\\':
                        if (i + 2 < pattern.length) {
                            if (pos + 1 >= serial.length) {
                                serialPassed = false;
                                break OUTER;
                            }
                            if (pattern[i + 1] == 'M' && pattern[i + 2] == 'M') {
                                if(serial[pos] == '0') {
                                    if(serial[pos + 1] == '0' || !Character.isDigit(serial[pos + 1])) {
                                        serialPassed = false;
                                        break OUTER;
                                    } else {
                                        pos++;
                                        i += 2;
                                    }
                                } else if(serial[pos] == '1') {
                                    if(serial[pos + 1] != '0' && serial[pos + 1] != '1' && serial[pos + 1] != '2') {
                                        serialPassed = false;
                                        break OUTER;
                                    } else {
                                        pos++;
                                        i += 2;
                                    }
                                } else {
                                    serialPassed = false;
                                    break OUTER;
                                }
                            } else if (pattern[i + 1] == 'Y' && pattern[i + 2] == 'Y') {
                                if(i + 4 < pattern.length) {
                                    if(pos + 3 >= serial.length) {
                                        serialPassed = false;
                                        break OUTER;
                                    }
                                    if (pattern[i + 3] == 'Y' && pattern[i + 4] == 'Y') {
                                        if (Character.isDigit(serial[pos]) && serial[pos] != '0' &&
                                                Character.isDigit(serial[pos + 1]) &&
                                                Character.isDigit(serial[pos + 2]) &&
                                                Character.isDigit(serial[pos + 3])) {
                                            pos += 3;
                                            i += 4;
                                        }
                                    } else {
                                        if(Character.isDigit(serial[pos]) && Character.isDigit(serial[pos + 1])) {
                                            pos++;
                                            i += 2;
                                        } else {
                                            serialPassed = false;
                                            break OUTER;
                                        }
                                    }
                                } else {
                                    if(Character.isDigit(serial[pos]) && Character.isDigit(serial[pos + 1])) {
                                        pos++;
                                        i += 2;
                                    } else {
                                        serialPassed = false;
                                        break OUTER;
                                    }
                                }
                            } else {
                                if ( pattern[i] != serial[pos] ) {
                                    serialPassed = false;
                                    break OUTER;
                                }
                            }
                        } else {
                            if ( pattern[i] != serial[pos] ) {
                                serialPassed = false;
                                break OUTER;
                            }
                        }
                        break;
                    default: // liternal match expected
                        if ( pattern[i] != serial[pos] ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                }
                pos++;
            }
        }



        return serialPassed;
    }

    private List<String> getSerialNumbers ( String startingSn, String endingSn, Integer quantity, String prefix, String suffix, boolean useIntRange, SerialNumberRangeRequestDTO requestDTO, Session session ) {
        List<String> response = new ArrayList<>();
        String nextSn = startingSn;
        String thisSn = "";
        int i;
        Integer startingQuantity = quantity;
        boolean endingSnReached = false;
        boolean maxTriesReached = false;
        boolean quantityReached = false;
        List<String> duplicateSerials = new ArrayList<>();

        while (!quantityReached && !endingSnReached && !maxTriesReached) {
            if (quantity > 0) {
                for (i = 0; i < quantity; i++) {
                    thisSn = prefix + nextSn + suffix;
                    response.add(thisSn);
                    nextSn = increment(nextSn, useIntRange);
                    if (thisSn.equals(endingSn)) {
                        endingSnReached = true;
                        break;
                    }
                }
            } else if (!"".equals(endingSn)) {
                for (i = 0; i < 1000; i++) {  // Sanity check so we don't go into an infinite loop if ending SN will never match due to a pattern issue
                    thisSn = prefix + nextSn + suffix;
                    response.add(thisSn);
                    nextSn = increment(nextSn, useIntRange);
                    if (thisSn.equals(endingSn)) {
                        endingSnReached = true;
                        break;
                    }
                }
                maxTriesReached = true;
            } else {
                maxTriesReached = true;
            }

            if (session != null  && "G".equals(requestDTO.getModuleType())) {
                duplicateSerials.clear();
                List<String> duplicateSerialTemp = gSerialAssignDAO.checkForDuplicateSerials( session, response, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit() );
                duplicateSerials.addAll(duplicateSerialTemp);
                if (requestDTO.isRemoveStarting() && response.size() > 1) {
                    response.subList(1, response.size()).removeAll(duplicateSerials);
                } else {
                    response.removeAll(duplicateSerials);
                }
            }

            if (startingQuantity > 0) {
                if (response.size() == startingQuantity) {
                    quantityReached = true;
                } else if (response.size() < startingQuantity) {
                    quantity = startingQuantity - response.size();
                }
            }
        }

        return response;
    }

    private String increment ( String number, boolean useIntRange ) {
        if ( useIntRange ) {
            // should be safe to cast as int, we've already verified from pattern that it's a number
            int s = Integer.parseInt( number );
            return Integer.toString( s + 1 );
        } else {
            char[] cars = number.toUpperCase().toCharArray();
            OUTER:
            for ( int i = cars.length - 1; i >= 0; i-- ) {
                switch ( cars[i] ) {
                    case 'Z':
                        cars[i] = 'A';
                        break;
                    case '9':
                        cars[i] = '0';
                        break;
                    default:
                        if ( Character.isLetterOrDigit( cars[i] ) ) {
                            cars[i]++;
                            break OUTER;
                        }
                        break;
                }
            }
            return String.valueOf( cars );
        }
    }

    private void validateDuplicateSerial ( Session session, List<String> serials, SerialNumberRangeRequestDTO requestDTO, List<String> duplicateSerials ) {

        boolean serialExists;
        Set<String> newSerials = new HashSet<>( serials );

        List<String> buList = businessUnitService.getRelatedBusinessUnits(session, requestDTO.getBusinessUnit());

        switch ( requestDTO.getModuleType() ) {
            case "SI":
                // rjw 6/14/2018 - just noticed this issue & added ToDo
                // ToDo: This is a terrible way to handle this check, RI_SERIAL could have a massive amount of data in it.
                List<RiSerial> riSerials = riSerialsDAO.getRiSerialsByBU( session, requestDTO.getBusinessUnit() );
                for ( RiSerial serial : riSerials ) {
                    serialExists = newSerials.contains( serial );
                    if ( serialExists ) {
                        isSuccessful = false;
                        messageCode = 4;
                        errMessage = "Duplicate serial number.";
                        return;
                    }
                }
                break;
            case "G":
                List<String> duplicateSerialTemp = gSerialAssignDAO.checkForDuplicateSerials( session, serials, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit() );
                duplicateSerials.addAll(duplicateSerialTemp);
                if ( !duplicateSerials.isEmpty() ) {
                    isSuccessful = false;
                    messageCode = 4;
                    errMessage = "SERIAL_ALREADY_EXISTS";
                    return;
                }
                break;
            case "GCUST":
                serialExists = gSerialAssignDAO.checkForDuplicateCustSerials( session, serials, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), buList );
            default:
                break;
        }
    }

    private void validateDuplicateSerial ( Session session, List<String> serials, ValidateSerialNumbersRequestDTO req ) {

        boolean serialExists;
        Set<String> newSerials = new HashSet<>( serials );

        List<String> buList = businessUnitService.getRelatedBusinessUnits(session, req.getBusinessUnit());

        switch ( req.getModuleType() ) {
            case "SI":
                // rjw 6/14/2018 - just noticed this issue & added ToDo
                // ToDo: This is a terrible way to handle this check, RI_SERIAL could have a massive amount of data in it.
                List<RiSerial> riSerials = riSerialsDAO.getRiSerialsByBU( session, req.getBusinessUnit() );
                for ( RiSerial serial : riSerials ) {
                    serialExists = newSerials.contains( serial );
                    if ( serialExists ) {
                        isSuccessful = false;
                        messageCode = 4;
                        errMessage = "Duplicate serial number.";
                        return;
                    }
                }
                break;
            case "G":
                List<String> duplicateSerials = gSerialAssignDAO.checkForDuplicateSerials( session, serials, req.getSnUniqueOrSnPn(), req.getPartNumber(), req.getBusinessUnit() );
                if ( !duplicateSerials.isEmpty() ) {
                    isSuccessful = false;
                    messageCode = 4;
                    errMessage = "SERIAL_ALREADY_EXISTS";
                    return;
                }
                break;
            case "GCUST":
                serialExists = gSerialAssignDAO.checkForDuplicateCustSerials( session, serials, req.getSnUniqueOrSnPn(), req.getPartNumber(), buList );
            default:
                break;
        }

    }

    public String getWoFirstSn(String pattern) {
        char[] charPattern = pattern.toCharArray();
        for (int i=0; i<pattern.length(); i++) {
            if(charPattern[i] == '#' && i < pattern.length()-1){
                charPattern[i] = '0';
            } else if (charPattern[i] == '#' && i == pattern.length()-1) {
                charPattern[i] = '1';
            }
        }
        return String.valueOf(charPattern);
    }

}
