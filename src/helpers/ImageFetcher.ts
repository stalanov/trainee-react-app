const params: Record<string, string | number> = {
  action: 'query',
  formatversion: 2,
  prop: 'pageimages',
  piprop: 'original',
  pilicense: 'any',
  format: 'json',
  redirects: 1,
};

export async function getImageUrl(title: string) {
  let url = 'https://en.wikipedia.org/w/api.php?origin=*';
  Object.keys(params).forEach(function (key) {
    url += '&' + key + '=' + params[key];
  });

  url += '&titles=' + title;

  return fetch(url)
    .then((response) => {
      return response.json();
    })
    .then((response) => {
      return response.query.pages[0].original?.source;
    })
    .catch((error) => {
      console.warn(error);
    });
}
