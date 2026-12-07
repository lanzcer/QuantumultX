let body = $response.body;

if (body) {
  body = body
    .replace(/"rxrq":"(?:\\u[0-9a-fA-F]{4}\\u[0-9a-fA-F]{4}){11}"/g, '"rxrq":"2026年09月01日"')
    .replace(/"byrq":"(?:\\u[0-9a-fA-F]{4}\\u[0-9a-fA-F]{4}){11}"/g, '"byrq":"2031年06月30日"')
    .replace(/"xjzt":"[^"]*"/g, '"xjzt":"在籍（注册学籍）"')
    .replace(/"xz":"[^"]*"/g, '"xz":"5年"')
    .replace(/"yxmc":"[^"]*"/g, '"yxmc":"清华大学"');
}

$done({ body });
