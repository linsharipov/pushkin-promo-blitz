export const mapUrl = (address: string) =>
  `https://yandex.ru/maps/?text=${encodeURIComponent(`Москва, ${address}`)}`;

export const branchMapUrl = mapUrl("Сытинский переулок, 3, стр. 5");