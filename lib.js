const ehtriangulo = (l1, l2, l3) => {
    if ((l1 + l2 > l3)&&
    (l2 + l3 > l1)&&
    (l1 + l3 > l2)){
        return true;
    }

    return false;
};

const triangulochecker = (l1, l2, l3) => {
    const condicaotriangulo = ehtriangulo(l1, l2, l3);

    if(condicaotriangulo == true) {
        if(l1 == l2 && l2 == l3) return 'equilateral';
        if(l1 == l2 || l2 == l3 || l1 == l3) return 'isosceles';
        return 'scalene'
    }

    return 'none'
}

export { triangulochecker };