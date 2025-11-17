const range = document.getElementById('range');

range.addEventListener('input', (e) => {
    const value = +e.target.value;
    const label = e.target.nextElementSibling;

    const num_width = e.target.offsetWidth;     // total width of range
    const num_label_width = label.offsetWidth;  // width of label

    const max = +e.target.max;
    const min = +e.target.min;

    const left = value * (num_width / max) - num_label_width / 2 ;

    label.style.left = `${left}px`;
    label.innerHTML = value;
});
