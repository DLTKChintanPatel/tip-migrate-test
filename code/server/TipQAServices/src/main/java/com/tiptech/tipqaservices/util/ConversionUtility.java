// LINT_TAG 76AFD42CA515D13A5BB2FE1E75940E52AB3555CFDB5A7410B86D7D708A038976
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.interfaces.CritAttach;
import com.tiptech.tipqadatamodel.util.Pair;
//import fr.opensagres.poi.xwpf.converter.pdf.PdfConverter;
//import fr.opensagres.poi.xwpf.converter.pdf.PdfOptions;
import org.apache.commons.codec.binary.Base64;
import org.apache.fop.apps.FOPException;
import org.apache.fop.apps.FOUserAgent;
import org.apache.fop.apps.Fop;
import org.apache.fop.apps.FopFactory;
import org.apache.fop.apps.MimeConstants;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.graphics.image.LosslessFactory;
import org.apache.pdfbox.pdmodel.graphics.image.PDImageXObject;
import org.apache.pdfbox.util.Matrix;
import org.apache.poi.hwpf.HWPFDocument;
import org.apache.poi.hwpf.converter.WordToFoConverter;
import org.apache.poi.hwpf.model.PicturesTable;
import org.apache.poi.hwpf.usermodel.Picture;
import org.apache.poi.util.XMLHelper;
//import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.fit.cssbox.swingbox.BrowserPane;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Result;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerException;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.sax.SAXResult;
import java.awt.Dimension;
import java.awt.Graphics;
import java.awt.GraphicsConfiguration;
import java.awt.GraphicsDevice;
import java.awt.GraphicsEnvironment;
import java.awt.Image;
import java.awt.geom.AffineTransform;
import java.awt.image.BufferedImage;
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.net.URL;
import java.nio.channels.FileChannel;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service(value = "ConversionUtility")
@Scope("singleton")
public class ConversionUtility {

    final static Logger logger = LogManager.getLogger(ConversionUtility.class);

    private static FopFactory fopFactory = null;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private SessionFactory sessionFactory;

    private void initialize() {
        if (fopFactory == null) {
            String webAppContextPath = context.getRealPath("");
            String confPath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "fop.xconf";
            fopFactory = FopFactory.newInstance(new File(confPath).toURI());
        }
    }

    @Transactional
    public File AttachmentToPDF(CritAttach attach, String outPath) {

        initialize();

        Session session = sessionFactory.getCurrentSession();

        File outFile = null;
        try {
            // determine where it is actually located
            String fileName = null;
            Blob blob = null;

            if (attach.getDmsn() != null && attach.getDmsn() > 0) {
                // DM Document
                List<DmRepository> resultList = attachmentsDAO.getDMRepositoryByRev(session, attach.getDmsn(), attach.getDocRev(), attach.getDmsnBusinessUnit(), "");
                if (resultList != null && !resultList.isEmpty()) {
                    DmRepository repo = resultList.get(0);
                    fileName = repo.getFilename();
                    blob = repo.getDocument();
                }
            } else {
                // Attach doc
                fileName = attach.getFilename();
                blob = attach.getAttachment();
            }

            if (blob != null && blob.length() > 0) {
                // this will get you the extension of the file (if it has one) or the full file name otherwise
                int lastIdx = fileName.lastIndexOf(".");
                String ext = fileName.substring(lastIdx + 1).toLowerCase();
                String base = fileName.substring(0, lastIdx);

                try (BufferedInputStream src = new BufferedInputStream(blob.getBinaryStream());) {

                    switch (ext) {
                        case "doc":
                            outFile = docToPdf(src, base);
                            break;
                        case "docx":
                            outFile = docxToPdf(src, base);
                            break;
                        case "pdf":
                            outFile = writeInputToOutput(src, base);
                            break;
                        case "jpg":
                        case "jpeg":
                        case "gif":
                        case "tif":
                        case "tiff":
                        case "png":
                        default:
                            // try it as an image...
                            outFile = imageToPdf(src, base);
                            break;
                    }

                } catch (SQLException | IOException e) {
                    e.printStackTrace();
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return outFile;
    }

    public File writeInputToOutput(BufferedInputStream src, String path) throws IOException {
        File newFile = File.createTempFile(path, ".pdf");

        try (
                BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(newFile));
                ) {

            int b;
            while ((b = src.read()) != -1) {
                out.write(b);
            }

        } catch (IOException e) {
            e.printStackTrace();
        }
        return newFile;
    }

    private void replaceGraphicCommentsWithInline(Document doc, Node elem, Map<String, List<Pair<String,String>>> picSrc) {
        NodeList nlist = elem.getChildNodes();
        elem.getAttributes();
        int len = nlist.getLength();
        if (len > 0) {
            for (int i = 0; i < len; i++) {
                Node item = nlist.item(i);
                if (item.getNodeType() == Node.COMMENT_NODE) {
                    String txt = item.getTextContent();

                    if ( Pattern.matches("Image link to '[^']+' can be here", txt) ) {
                        String[] res = txt.split("'");
                        Element graph = doc.createElement("fo:external-graphic");
                        List<Pair<String,String>> atts = picSrc.get(res[1]);

                        for (Pair<String,String> pair : atts) {
                            graph.setAttribute(pair.getLeft(), pair.getRight());
                        }

                        elem.insertBefore(graph, item);
                        elem.removeChild(item);
                    }
                } else if (item.getNodeType() == Node.ELEMENT_NODE) {
                    replaceGraphicCommentsWithInline(doc, item, picSrc);
                }
            }
        }
    }

    private String thousanthsToPercent(int val) {
        String temp = Integer.toString(val);
        if (temp.length() < 3) {
            temp = ("000".substring(temp.length())) + temp;
        }
        // split into front and rear
        int idx = temp.length() - 1;
        String front = temp.substring(0, idx);
        String back = temp.substring(idx);

        while ( front.startsWith("0") && front.length() > 1) {
            front =  front.substring(1);
        }
        String result = front + "." + back;
        return result;
    }

    public File docToPdf(BufferedInputStream src, String path) throws IOException {
        initialize();

        //File foFile = File.createTempFile(path, ".fo");
        File newFile = File.createTempFile(path, ".pdf");

        FOUserAgent foUserAgent = fopFactory.newFOUserAgent();

        try (
                BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(newFile));
                //BufferedOutputStream fout = new BufferedOutputStream(new FileOutputStream(foFile));
                ){

            HWPFDocument hwpfDocument = new HWPFDocument(src);
            PicturesTable pt = hwpfDocument.getPicturesTable();
            List<Picture> picList = pt.getAllPictures();
            Map<String, List<Pair<String,String>>> picNameList = new HashMap<>(picList.size());

            for ( Picture pic : picList ) {
                List<Pair<String,String>> attList = new ArrayList<>();
                String full = pic.suggestFullFileName();
                int hscale = pic.getHorizontalScalingFactor(); // width
                int vscale = pic.getVerticalScalingFactor();  // height

                attList.add(new Pair("content-width", thousanthsToPercent(hscale) + "%"));
                attList.add(new Pair("content-height", thousanthsToPercent(vscale) + "%"));
                String srcTxt = "url('data:" + pic.getMimeType() + ";base64," + Base64.encodeBase64String(pic.getContent()) + "')";
                attList.add(new Pair("src", srcTxt));
                picNameList.put(full, attList);
            }

            WordToFoConverter wordToFoConverter = new WordToFoConverter(XMLHelper.newDocumentBuilder().newDocument());
            wordToFoConverter.processDocument(hwpfDocument);
            Document doc = wordToFoConverter.getDocument();

            // find pics and insert
            replaceGraphicCommentsWithInline(doc, doc.getDocumentElement(), picNameList);

            DOMSource domSource = new DOMSource( doc );
//            StreamResult streamResult = new StreamResult(fout);
//            Transformer serializer = XMLHelper.newTransformer();
//            serializer.transform( domSource, streamResult );

            Fop fop = fopFactory.newFop(MimeConstants.MIME_PDF, foUserAgent, out);

            // Resulting SAX events (the generated FO) must be piped through to FOP
            Result res = new SAXResult(fop.getDefaultHandler());

            Transformer transformer = TransformerFactory.newInstance().newTransformer();
            transformer.setOutputProperty(OutputKeys.INDENT, "yes");
            transformer.transform(domSource, res);

        } catch (TransformerException | IOException | FOPException e) {
            e.printStackTrace();
        }

        return newFile;
    }

    public File docxToPdf(BufferedInputStream src, String path) throws IOException {

        File newFile = File.createTempFile(path, ".pdf");

        try (
                BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(newFile))
        ){

//            XWPFDocument xwpfDocument = new XWPFDocument(src);
//            PdfOptions options = PdfOptions.create();
//            PdfConverter.getInstance().convert(xwpfDocument, out, options);

        } catch (IOException e) {
            e.printStackTrace();
        }

        return newFile;
    }

    public File imageToPdf(BufferedInputStream src, String path) throws IOException {

        File newFile = File.createTempFile(path, ".pdf");

        try (
                PDDocument doc = new PDDocument();
        ) {
            BufferedImage originalImage = ImageIO.read(src);

            PDPage page = new PDPage(PDRectangle.LETTER);
            doc.addPage(page);

            PDRectangle rect = page.getMediaBox();

            PDImageXObject pdImage = LosslessFactory.createFromImage(doc, originalImage);

            PDPageContentStream contents = new PDPageContentStream(doc, page);

            // image dimensions
            float width = pdImage.getWidth();
            float height = pdImage.getHeight();

            // page dimensions
            float pwidth = rect.getWidth();
            float pheight = rect.getHeight();

            float scale = 1;
            int rotate = 0;

            // determine orientation and scale factor, margin of 20
            if ((width + 40) > pwidth) {
                float res = (pwidth - 40) / width;
                if (res < scale) {
                    scale = res;
                }
            }
            if ((height + 40) > pheight) {
                float res = (pheight - 40) / height;
                if (res < scale) {
                    scale = res;
                }
            }

            // if we have to scale down, and we're wider than tall, go to landscape to maximize image
            if (scale < 1 && width > height){
                scale = 1;
                rotate = 270;
                if ( (width + 40) > pheight) {
                    float res = (pheight - 40) / width;
                    if (res < scale) {
                        scale = res;
                    }
                }
                if ( (height + 40) > pwidth) {
                    float res = (pwidth - 40) / height;
                    if (res < scale) {
                        scale = res;
                    }
                }
            }

            // Scaled width and height
            float shigh = height * scale;
            float swide = width * scale;

            // determine starting point on page to center image, you're dealing with the lower left corner of the image...
            float x;
            float y;
            if (rotate == 0) {
                x = ((pwidth - swide) / 2);
                y = ((pheight - shigh) / 2);
            } else {
                x = ((pwidth - shigh) / 2);
                y = pheight - ((pheight - swide) / 2);
            }

            // build the transform, translate, rotate, scale
            AffineTransform at = new AffineTransform();
            at.translate(x, y);
            if (rotate != 0) {
                at.rotate(Math.toRadians(rotate));
            }
            at.scale(swide, shigh);
            Matrix mat = new Matrix(at);

            // draw
            contents.drawImage(pdImage, mat);
            contents.close();

            doc.save(newFile);

        } catch (IOException e) {
            e.printStackTrace();
        }

        return newFile;
    }

    public String replaceSrc(String baseName, String input, List<File> temp_files) {
        Pattern pat = Pattern.compile("src=\"data:image/([^;]+);base64,([^\"]+)\"");
        Matcher m = pat.matcher(input);
        StringBuffer sb = new StringBuffer();
        try {
            java.util.Base64.Decoder decoder = java.util.Base64.getDecoder();
            while (m.find()) {
                String b64 = m.group(2);
                String newSrc = "src=\"\"";
                if (b64 != null && b64.length() > 0) {
                    File newFile = File.createTempFile(baseName, "." + m.group(1));
                    byte[] decoded = decoder.decode(b64);
                    FileOutputStream out = new FileOutputStream(newFile);
                    FileChannel c = out.getChannel();
                    logger.debug("start write: " + System.currentTimeMillis());
                    out.write(decoded);
                    out.flush();
                    c.force(true);
                    out.getFD().sync();
                    out.close();
                    logger.debug( "close: " + System.currentTimeMillis());
                    URI uri = newFile.toURI();
                    URL url = uri.toURL();
                    newSrc = "src=\"" + url.toExternalForm() + "\"";
                    temp_files.add(newFile);

                    Object obj = null;
                    while (obj == null) {
                        try {
                            obj = url.getContent();
                            logger.debug("obj: " + obj.getClass());
                        } catch (Exception e) {
                            logger.debug(e.getMessage());
                        }
                        wait(300);
                    }
                    logger.debug("newFile: " + newFile.getName() + ", " + newFile.length() + ", " + System.currentTimeMillis());
                }
                m.appendReplacement(sb, newSrc);
            }
            m.appendTail(sb);
        } catch (Exception e) {
            e.printStackTrace();
            return input;
        }
        logger.debug("replaceSrc: " + sb.toString());
        return sb.toString();
    }

    public String replaceBase64withFile(String baseName, String input, List<File> temp_files) {
        Pattern pat = Pattern.compile("(<img [^>]*>)");
        Matcher m = pat.matcher(input);
        StringBuffer sb = new StringBuffer();
        int cnt = 0;
        while (m.find()) {
            String newBase = baseName + "-" + Integer.toString(cnt);
            String newSrc = replaceSrc(newBase, m.group(1), temp_files);
            m.appendReplacement(sb, newSrc);
            cnt++;
        }
        m.appendTail(sb);
        logger.debug(sb.toString());
        return sb.toString();
    }

    public Image htmlToPng(String html, int width, int height) throws IOException {
        logger.debug("htmlToPng: " + System.currentTimeMillis());
        GraphicsEnvironment ge = GraphicsEnvironment.getLocalGraphicsEnvironment();
        GraphicsDevice gd = ge.getDefaultScreenDevice();
        GraphicsConfiguration gc = gd.getDefaultConfiguration();

        BufferedImage image = gc.createCompatibleImage(width, height);

        Graphics graphics = image.createGraphics();

        BrowserPane swingbox = new BrowserPane();
        swingbox.setText(html);
        //JEditorPane jep = new JEditorPane("text/html", html);
        //jep.setContentType();
        swingbox.setSize(width, height);
        swingbox.print(graphics);

        image.flush();

//        ByteArrayOutputStream os = new ByteArrayOutputStream();
//        ImageIO.write(image, "png", os);
//        byte[] result = os.toByteArray();
        return image;
    }
//   nlp: htmlToSvg method is not in use

//    public String htmlToSvg(String html, int width, int height) throws IOException {
//        logger.debug("htmlToSvg: " + System.currentTimeMillis());
//
//        ByteArrayOutputStream b = new ByteArrayOutputStream();
//
//        try (
//                BufferedOutputStream out = new BufferedOutputStream(b);
//                ) {
//            InputStream in = new ByteArrayInputStream(html.getBytes());
//            HtmlImageRenderer htmlImageRenderer = new HtmlImageRenderer();
//            htmlImageRenderer.setWindowSize(new Dimension(width, height), false);
//            htmlImageRenderer.setLoadImages(true, false);
//            htmlImageRenderer.setMediaType("Print");
//
//            htmlImageRenderer.renderStream(in, out, "SVG", "A4");
//            out.flush();
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//
//        return b.toString();
//    }
}
