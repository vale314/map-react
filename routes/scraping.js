const request = require("request");
const cheeiro = require("cheerio");
const express = require("express");
const fs = require("fs");
const he = require("he");
const path = require("path");
const spanishDb = require("../modules/spanish");

const auth = require("../middleware/auth");
const router = express.Router();

// @route     GET api/auth
// @desc      Get logged in user and return user
// @access    Private
router.post("/", auth, async (req, res) => {
  const { site } = req.body;
  request(site, (error, response, html) => {
    if (!error && response.statusCode == 200) {
      var $ = cheeiro.load(html);
      const output = $("body").html();

      let spanish = new spanishDb();

      spanish.loadBdFromFile();

      let t = output.replace(/<[^>]+>/g, "");

      $("script").each(function () {
        t = t.replace($(this).html(), "");
      });

      var decodedStripedHtml = he.decode(t);

      var textByLine = decodedStripedHtml.replace(/,/g, " ");
      textByLine = textByLine.replace(/(\r\n|\n|\r)/gm, " ");
      textByLine = textByLine.replace(/(\r\t|\t|\r)/gm, " ");
      textByLine = textByLine.replace(/ +(?= )/g, "");
      textByLine = textByLine.replace(/\./g, "");

      fs.writeFileSync("test", decodedStripedHtml);
      fs.writeFileSync("test2", textByLine);

      var r = spanish.analyseTextArrayLineal(textByLine);

      var resu = r.resu;

      return res.status(200).json({ data: resu, text: textByLine });
    } else {
      return res.status(409).json({ data: [] });
    }
  });
});

// @route     GET api/auth
// @desc      Get logged in user and return user
// @access    Private
router.post("/ia", auth, async (req, res) => {
  const { site } = req.body;
  request(site, async (error, response, html) => {
    if (!error && response.statusCode == 200) {
      var $ = cheeiro.load(html);
      const output = $("body").html();

      let t = output.replace(/<[^>]+>/g, "");

      $("script").each(function () {
        t = t.replace($(this).html(), "");
      });

      // Imports the Google Cloud client library
      const language = require("@google-cloud/language");

      // Instantiates a client
      const client = new language.LanguageServiceClient({
        projectId: "hypnotic-surfer-275100",
        credentials: {
          type: "service_account",
          project_id: "hypnotic-surfer-275100",
          private_key_id: "d35498f577f81f8c8e178c1f841285e0a16600c5",
          private_key:
            "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDrmjGCEtZXg7tv\nMeCxB+xrAXaxhnC3IDh/6GR5YOlyG2R40Hb7UyP1UPH7hzUQxjH9f8/X4o/O6x6G\nTNXNyp4sG+/P68IYUgnmMmD8+RO5UgzLHqo0XJ+gobCe8kZuArqDOBfCF6iyL6mz\nHlDKRdQhPmR7hwj748RauR6VAmFvr3IXi6N6vc8ZhFobzTqHuEM+Bc1yyUGx5bK0\nZYCTwWec/ozCfWZ3EQrLsg5XuwKiLA48BmRHJW4UIyV5iZbmTcivvymx4X014noi\nYZkD0J7POqyRQVvKFXVxrNVllKsp4snV02jMrs7GkHSaRotuXFp/2d1K+GrWfY41\nnmoaiTvtAgMBAAECggEAL0Ih6aMxKuNB4ttIpIIAHnOv9QqQS+9S3fdFxiIWGX0c\noW5BW4bRCOlYbJlxn8B9sQlk7bskmP8JA6vgXBPnN9ZPu29hIsM7+JiE42Fr3ymx\n5sFrJy8oFs6wEKXs0i7Kbj0/aL+Zp0pPuh3b20L3+sYa3jtXJj2I+qC03XNZi47t\nZ4syBTImBsfyUt1Gf2pq8XSgHOxsvVN9wVAT8aF0nuz/dGRvZqYdwejuNpDH1J+i\nbXJl12GMO4/unOA2Ons0BJrbGFgYOZtg730BCfcwxwLBXWoak5tjjv4CHRp6ClIP\nsFCs/kRlttDA2dlzP2AjaQjOM6orA05QgSpGy3uyeQKBgQD2aY9IoKVQLbF1Z8t7\n9uqqaYIV66I0QzNzGJxpuWO35jqczVK6QSfyPY3s0PlbcwLJLvgllg2gRy7bbl0y\nST2LKMZXQsV2WYMQyhqwZbBzeuC3Ks6PNGisc9kSHMnj5wroQzi+VbAM3DaTUi0V\nuQm64z/JbUrXP8ImoQtdUxA2BQKBgQD0xPVPFj9ci87SPtl11huWkFqxkqQ2oSxW\nxtJFaAWIVIMSZQl+Od0ImwT+mtHUBmDmqLgqEDr5/+AgGbbSXXZ4D1xDEA7lJv61\nMZVYLMhcelbxSvEqe+vZLntLnVYrlxD1jO4dl1kx6nV2LrlPXg/lLJzRnvR0FdUR\n9CWvUsoqyQKBgQCfdgJmgqdYcqlzi97v8wM7kpm/a8SFQ7PI2PVnqbRxbskhbfIK\nXF3ocpMk3LtxxcTYws+NK0TYIxicohgnkaQFKTbpg2lbxGN/+vo4iyYcJTnE7yvL\nGqRebX3dLcos9PhnBBF1gugx+lRLFBPfCebVDXja9iJHl5gh/XfoRfeorQKBgAco\n37gRgYb2e/VAa2H8AlCUJmL9VBpY+pALPslS8p57Ql4+YFm13ZZL2oiMBMk76oe0\ntbZdRSxc5LRrrCJZI4b9hAheJuFjE54/NgwfOzkhRvvF4moIt+xhZK/giU27HH7i\nQXDSJYTFQ+xSD4+Xw8VDWc7z5Fik7teYmaWYOVupAoGBAMMdOFgCKznmrUsK/3Zr\nQwVxoIu/Bsl+84Mn7eglHIah0XMhBe5Kqr+ARyk3sKHYFHuGVJMceaO03dkhUR5r\nVurTVrAErcgF/DexVeiwgkS0fGtJwIDU0O+zJnjMTUzKjXSktbSV+L6W6odftNJu\nRQNJyYrV08AhnMCGW7CRNdr6\n-----END PRIVATE KEY-----\n",
          client_email:
            "ia-nlp-google@hypnotic-surfer-275100.iam.gserviceaccount.com",
          client_id: "109784383896200697925",
          auth_uri: "https://accounts.google.com/o/oauth2/auth",
          token_uri: "https://oauth2.googleapis.com/token",
          auth_provider_x509_cert_url:
            "https://www.googleapis.com/oauth2/v1/certs",
          client_x509_cert_url:
            "https://www.googleapis.com/robot/v1/metadata/x509/ia-nlp-google%40hypnotic-surfer-275100.iam.gserviceaccount.com",
        },
      });

      var decodedStripedHtml = he.decode(t);

      var textByLine = decodedStripedHtml.replace(/,/g, " ");
      textByLine = textByLine.replace(/(\r\n|\n|\r)/gm, " ");
      textByLine = textByLine.replace(/(\r\t|\t|\r)/gm, " ");
      textByLine = textByLine.replace(/ +(?= )/g, "");
      textByLine = textByLine.replace(/\./g, "");

      fs.writeFileSync("test", decodedStripedHtml);
      fs.writeFileSync("test2", textByLine);

      const document = {
        type: "PLAIN_TEXT",
        language: "ES",
        content: textByLine,
      };

      var [syntax] = await client.analyzeSyntax({
        document,
        encodingType: "UTF8",
      });

      var resu = [];

      syntax.tokens.forEach((part) => {
        resu.push({ word: part.text.content, token: part.partOfSpeech.tag });
      });

      return res.status(200).json({ data: resu, text: textByLine });
    } else {
      return res.status(409).json({ data: [] });
    }
  });
});

module.exports = router;
