// LINT_TAG 6D3E2763B1CEFFAA8AF6340C669524A4D5A576CF2C465290409751E6A34D4DB4
package com.tiptech.tipqaservices.service;

import com.habarisoft.scroogexhtml.ScroogeXHTML;
import com.habarisoft.scroogexhtml.converter.DocumentType;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import com.tiptech.tipqaservices.util.HtmlToRtfConverter;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.IOUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.swing.text.Document;
import javax.swing.text.rtf.RTFEditorKit;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringReader;
import java.io.StringWriter;
import java.security.InvalidParameterException;
import java.sql.Clob;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "MemoService")
@Scope("singleton")
public class MemoService {

    final static Logger logger = LogManager.getLogger(MemoService.class);

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private HtmlToRtfConverter htmlToRtfConverter;

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit) {
        logger.debug("Getting memo text.");
        return getMemoText(req, businessUnit, "T".equals(req.getUseHistory()));
    }
    
    public MemoResponseDTO getMemoTextAudit(MemoRequestDTO req, String businessUnit) {
        logger.debug("Getting memo text audit.");
        return getMemoTextAuditData(req, businessUnit);
    }
    
    public MemoResponseDTO getMemoHist(MemoRequestDTO req, String businessUnit){
        logger.debug("Getting memo text hist.");
        return getMemoText(req, businessUnit, true);
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit, boolean useHistory) {
        return getMemoText(req, businessUnit, useHistory, null);
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit, boolean useHistory, Session session) {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, MemoRequestDTO.class));
        }
     
        MemoTextIntfc memoTextIntfc = session != null 
                ? memosDAO.getMemoText(session, businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory)
                : memosDAO.getMemoText(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();

        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream inForText = null;
            InputStream inForHtml = null;
            String text = null;
            String htmlText = null;
            try {
                BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
                Clob memoTextClob = memoTextIntfc.getMemoText();
                /**
                 * Changing the code below to convert RTF to plain text. This
                 * change is required till the RTF display is fixed. TODO !!! :
                 * Remove the RTF Editor Kit usage as soon as we have a way to
                 * display the RTF text. Do check out the rtfToHtml method below
                 * - it does spit out html code.
                 */
                htmlText = memoTextClob.getSubString(1, (int) memoTextClob.length());
                
                if (htmlText.startsWith("{\\rtf1")) {
                    inForText = memoTextClob.getAsciiStream();
                    inForHtml = memoTextClob.getAsciiStream();
                    RTFEditorKit rtfParser = new RTFEditorKit();
                    Document document = rtfParser.createDefaultDocument();
                    rtfParser.read(inForText, document, 0);
                    text = document.getText(0, document.getLength());
                    String rtfText = IOUtils.toString(inForHtml, "UTF-8");
                    rtfText = preProcessRTFText(rtfText);
                    ScroogeXHTML scrooge = new ScroogeXHTML();
//                 configure conversion options
                    scrooge.setAddOuterHTML(true);
                    scrooge.setConvertTables(true);
                    scrooge.setDocumentType(DocumentType.HTML5);
                    htmlText = scrooge.convert(rtfText);
                    htmlText = htmlText.replaceAll("(&nbsp;){8}", "&nbsp;&nbsp;&nbsp;&nbsp;");
                } else {
                    htmlText = memoTextClob.getSubString(1, (int) memoTextClob.length());
                    text = htmlText;
                }

                if (!isNull(htmlText)) { // DDD 2/21/2018: Need to remove title tag from appearing in the memo text to user
                    htmlText = htmlText.replace("<title>Untitled document</title>", "");
                }
                if (text.length() == 0) {
                    StringWriter w = new StringWriter();
                    IOUtils.copy(memoTextIntfc.getMemoText().getCharacterStream(), w);
                    text = w.toString();
                    htmlText = text;
                }
                memoResponseDTO.setText(htmlText); //DDD: Badri asked to set html in Memo Text
                memoResponseDTO.setMemoHtml(htmlText);//
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if (inForText != null) {
                    try {
                        inForText.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
                if (inForHtml != null) {
                    try {
                        inForHtml.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }

    public MemoResponseDTO getMemoText(Session session, MemoRequestDTO req, String businessUnit, boolean useHistory) {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, MemoRequestDTO.class));
        }
     
        MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(session, businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        

        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream inForText = null;
            InputStream inForHtml = null;
            String text = null;
            String htmlText = null;
            try {
                BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
                Clob memoTextClob = memoTextIntfc.getMemoText();
                /**
                 * Changing the code below to convert RTF to plain text. This
                 * change is required till the RTF display is fixed. TODO !!! :
                 * Remove the RTF Editor Kit usage as soon as we have a way to
                 * display the RTF text. Do check out the rtfToHtml method below
                 * - it does spit out html code.
                 */
                htmlText = memoTextClob.getSubString(1, (int) memoTextClob.length());
                
                if (htmlText.startsWith("{\\rtf1")) {
                    inForText = memoTextClob.getAsciiStream();
                    inForHtml = memoTextClob.getAsciiStream();
                    RTFEditorKit rtfParser = new RTFEditorKit();
                    Document document = rtfParser.createDefaultDocument();
                    rtfParser.read(inForText, document, 0);
                    text = document.getText(0, document.getLength());
                    String rtfText = IOUtils.toString(inForHtml, "UTF-8");
                    rtfText = preProcessRTFText(rtfText);
                    // create a converter instance
                    ScroogeXHTML scrooge = new ScroogeXHTML();
//                 configure conversion options
                    scrooge.setAddOuterHTML(true);
                    scrooge.setConvertTables(true);
                    scrooge.setDocumentType(DocumentType.HTML5);
                    htmlText = scrooge.convert(rtfText);
                } else {
                    htmlText = memoTextClob.getSubString(1, (int) memoTextClob.length());
                    text = htmlText;
                }

                if (!isNull(htmlText)) { // DDD 2/21/2018: Need to remove title tag from appearing in the memo text to user
                    htmlText = htmlText.replace("<title>Untitled document</title>", "");
                }
                if (text.length() == 0) {
                    StringWriter w = new StringWriter();
                    IOUtils.copy(memoTextIntfc.getMemoText().getCharacterStream(), w);
                    text = w.toString();
                    htmlText = text;
                }
                memoResponseDTO.setText(htmlText); //DDD: Badri asked to set html in Memo Text
                memoResponseDTO.setMemoHtml(htmlText);//
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if (inForText != null) {
                    try {
                        inForText.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
                if (inForHtml != null) {
                    try {
                        inForHtml.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }
    
    /**
     * TODO : Talk to Dhaivat and refactor the above method to use this simple one.
     * Also, if agreed change the access modifier to private instead of public static
     * @param rtfText
     * @return 
     */
    public static String convertRTFToHTMLText(String rtfText) {
        String htmlText = rtfText;
        if (rtfText != null && rtfText.length() > 0) {
            rtfText = preProcessRTFText(rtfText);
            ScroogeXHTML scrooge = new ScroogeXHTML();
            //configure conversion options
            scrooge.setAddOuterHTML(true);
            scrooge.setConvertTables(true);
            scrooge.setDocumentType(DocumentType.HTML5);
            try {
                htmlText = scrooge.convert(rtfText);
                if (!isNull(htmlText)) {
                    htmlText = htmlText.replace("<title>Untitled document</title>", "");
                }
            } catch (IOException ex) {
                logger.error("Problem converting the given RTFText : "+ rtfText, ex);
            }
        }
        return htmlText;
    }

    public static String preProcessRTFText(String rtfText) {
        // Remove viewkind directives (handle multiple digits and optional  parameter)
        rtfText = rtfText.replaceAll("\\\\viewkind[0-9]+", "");
        rtfText = rtfText.replaceAll("\\\\uc[0-9]+", "");

        rtfText = rtfText.replaceAll("\\{\\\\pntext[^}]*\\}", "");

        return rtfText;
    }
    
    
    
    public MemoResponseDTO getMemoTextAuditData(MemoRequestDTO req, String businessUnit) {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, MemoRequestDTO.class));
        }
        
        MemoTextIntfc memoTextIntfc = memosDAO.getMemoTextAuditData(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn());
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        
        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream in = null;
            try {
                BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
                /**
                 * Changing the code below to convert RTF to plain text. This
                 * change is required till the RTF display is fixed. TODO !!! :
                 * Remove the RTF Editor Kit usage as soon as we have a way to
                 * display the RTF text. Do check out the rtfToHtml method below
                 * - it does spit out html code.
                 */
                in = memoTextIntfc.getMemoText().getAsciiStream();

                RTFEditorKit rtfParser = new RTFEditorKit();
                Document document = rtfParser.createDefaultDocument();
                rtfParser.read(in, document, 0);
                String text = document.getText(0, document.getLength());
                if (text.length() == 0) {
                    StringWriter w = new StringWriter();
                    IOUtils.copy(memoTextIntfc.getMemoText().getCharacterStream(), w);
                    text = w.toString(); 
                }
                memoResponseDTO.setText(text);
                //
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if (in != null) {
                    try {
                        in.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }

    public long saveMemo(Session session, String moduleType, String businessUnit, String text, Long mtsn) throws Exception {
        long mtsn1 = session != null ?
                memosDAO.updateMemo(session, moduleType, text, businessUnit, (mtsn !=null ? mtsn:0L))
                : memosDAO.updateMemo(moduleType, text, businessUnit, (mtsn !=null ? mtsn:0L));
        return mtsn1;
    }

    public long saveMemo(String moduleType, String businessUnit, String text, Long mtsn) {
        long mtsn1 = memosDAO.updateMemo(moduleType, text, businessUnit, (mtsn !=null ? mtsn:0L));
        return mtsn1;
    }
    
    public long saveMemoHist(String moduleType, String businessUnit, String text) {
        Long mtsn = memosDAO.updateMemoHist(moduleType, text, businessUnit);
        return mtsn;
    }

    public MemoResponseDTO getMemoHistText(MemoRequestDTO request) throws Exception {
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, MemoRequestDTO.class));
        }
        
        MemoResponseDTO response = new MemoResponseDTO();
        if (request.getMtsn() < 1) {
            response.setText("");
        } else {
            String moduleType = request.getModuleType();
            String businessUnit = request.getBusinessUnit();
            long mtsn = request.getMtsn();
            //DAO expects null if empty.
            if ("".equals(moduleType)) {
                moduleType = null;
            }
            if ("".equals(businessUnit)) {
                businessUnit = null;
            }
            response.setText(memosDAO.getMemoHistText(moduleType, businessUnit, mtsn));
        }
        return response;
    }
    public long saveMemoHtml(String moduleType, String businessUnit,String htmlStringMemo, Long instMtsn) throws InvalidParameterException, IOException {
        return this.saveMemoHtml(moduleType, businessUnit, htmlStringMemo, instMtsn, false); ///DDD : After talking to NJP, backward compability removed
    }
    
    public long saveMemoHtml(String moduleType, String businessUnit,String htmlStringMemo, Long instMtsn, boolean isConvertToRTF) throws InvalidParameterException, IOException{
        String instTextInRtf = isNullorEmpty(htmlStringMemo)? "" : htmlStringMemo;
        if(isConvertToRTF && !isNullorEmpty(htmlStringMemo)) {
            instTextInRtf = htmlToRtfConverter.covertHTMLToRTF((htmlStringMemo));
        }
        long tempMtsn;

        if (instMtsn == null) {
                tempMtsn = 0;
        } else {
                tempMtsn = instMtsn;
        }
        //TODO lgh: check to see if memo text is already the same?
        long mtsn = memosDAO.updateMemo(moduleType, instTextInRtf, businessUnit, tempMtsn);
        return mtsn;
    }
    
    public long copyMemoForHistRecord(String moduleType, String businessUnit, long memoMtsn) throws InvalidParameterException, IOException {
        MemoRequestDTO memoRequest = new MemoRequestDTO();
        memoRequest.setModuleType(moduleType);
        memoRequest.setMtsn(memoMtsn);
        memoRequest.setrStatus("A");
        memoRequest.setBusinessUnit(businessUnit);
        MemoResponseDTO memoResponseDTO = this.getMemoText( memoRequest, businessUnit, false );
        String memoText = memoResponseDTO.getMemoHtml();
        return this.saveMemoHistHtml(moduleType, businessUnit, memoText, false);
    }
    
    public long saveMemoHistHtml(String moduleType, String businessUnit,String htmlStringMemo) throws InvalidParameterException, IOException {
        return this.saveMemoHistHtml(moduleType, businessUnit, htmlStringMemo, true);
    }
    
    public long saveMemoHistHtml(String moduleType, String businessUnit,String htmlStringMemo, boolean isConvertToRTF) throws InvalidParameterException, IOException{
        String instTextInRtf = isNullorEmpty(htmlStringMemo)? "" : htmlStringMemo;
        if(isConvertToRTF && !isNullorEmpty(htmlStringMemo)) {
            instTextInRtf = htmlToRtfConverter.covertHTMLToRTF((htmlStringMemo));
        }
        //TODO lgh: check to see if memo text is already the same?
        long mtsn = memosDAO.updateMemoHist(moduleType, instTextInRtf, businessUnit);
        return mtsn;
    }
    
    public String toHtml(String string) {
        if (isNullorEmpty(string)) {
            return "<html><body></body></html>";
        }

        BufferedReader st = new BufferedReader(new StringReader(string));
        StringBuffer buf = new StringBuffer();

        try {
            String str = st.readLine();

            while (str != null) {
                if (str.equalsIgnoreCase("<br/>")) {
                    str = "<br>";
                }

                buf.append(str);

                if (buf.length() > 0 && !str.equalsIgnoreCase("<br>")) {
                    buf.append("<br>");
                }

                str = st.readLine();
            }
        } catch (IOException e) {
            e.printStackTrace();
        }

        buf.append("</body></html>");
        string = "<html><body>" + buf.toString();
        System.err.println("htmlStringMemo==> " + string);
        
        return string;
    }
    
    public long copyMemo(String srcModule, long srcMtsn, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        long newMtsn = memosDAO.copyMemo(srcModule, srcMtsn, srcBusinessUnit, dstModule, dstBusinessUnit);
        return newMtsn;
    }

    public MemoRequestDTO createMemoRequestDTO(String moduleType, long mtsn, String businessUnit) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType(moduleType);
        memoReq.setMtsn(mtsn);
        memoReq.setBusinessUnit(businessUnit);
        memoReq.setrStatus("A");
        return memoReq;
    }

    public String getMemoTextHtml(Long mtsn, String moduleType, String rStatus, String businessUnit) {
        if (mtsn != null && mtsn > 0) {
            return getMemoText(new MemoRequestDTO(moduleType, rStatus, mtsn), businessUnit).getMemoHtml();
        } else {
            return null;
        }
    }
}
