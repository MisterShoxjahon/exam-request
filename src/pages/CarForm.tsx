import { Select, Slider, Input, Form } from "antd";
import hiddenCar from "../assets/images/hidencar.png";
import { useState } from "react";

const { Option } = Select;

const CarForm = () => {
    const [loanAmount, setLoanAmount] = useState(0);
    const [loanTerm, setLoanTerm] = useState(6);

    const amountMarks = {
        0: "0",
        500: "500т",
        800: "800т",
        1100: "1,1м",
        1400: "1,4м",
        1700: "1,7м",
        2000: "2м",
        2300: "2,3м",
        2700: "2,7м",
        3000: "3м",
    };

    return (
        <div data-aos="fade-up" className="bg-[#f5f5f5] mt-[115px] w-full max-w-[1450px] rounded-3xl mx-auto p-4 sm:p-6 md:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
                <div className="lg:col-span-2 space-y-6 md:space-y-8">
                    <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-black text-center lg:text-left">
                        Заявка на автокредит
                    </h1>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 bg-[#d9d9d9] py-4 sm:py-5 px-4 sm:px-6 rounded-2xl">
                        <Select placeholder="Марка" className="w-full h-12" size="large">
                            <Option value="bmw">BMW</Option>
                            <Option value="audi">Audi</Option>
                            <Option value="toyota">Toyota</Option>
                        </Select>
                        <Select placeholder="Модель" className="w-full h-12" size="large">
                            <Option value="x5">X5</Option>
                            <Option value="q7">Q7</Option>
                            <Option value="camry">Camry</Option>
                        </Select>
                        <Select
                            placeholder="Комплектация"
                            className="w-full h-12"
                            size="large"
                        >
                            <Option value="base">Базовая</Option>
                            <Option value="lux">Люкс</Option>
                        </Select>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center gap-6 md:gap-8">
                        <img 
                            src={hiddenCar} 
                            alt="car" 
                            className="object-contain w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[250px] xl:max-w-[300px]" 
                        />

                        <div className="w-full space-y-4 md:space-y-6">
                            <div>
                                <p className="font-medium mb-2 text-sm sm:text-base">Сумма кредита, руб</p>
                                <Slider
                                    min={0}
                                    max={3000}
                                    step={100}
                                    marks={amountMarks}
                                    value={loanAmount}
                                    onChange={(val) => setLoanAmount(val)}
                                    tooltip={{ formatter: (val) => `${val} т` }}
                                    trackStyle={{ backgroundColor: "#", height: 6 }}
                                    handleStyle={{
                                        borderColor: "#",
                                        backgroundColor: "#",
                                        width: 18,
                                        height: 18,
                                    }}
                                    railStyle={{ height: 6 }}
                                    className="mb-2"
                                />
                                <p className="text-right font-semibold text-base sm:text-lg">
                                    {loanAmount.toLocaleString()} ₽
                                </p>
                            </div>

                            <div>
                                <p className="font-medium mb-2 text-sm sm:text-base">Срок кредита, мес.</p>
                                <Slider
                                    min={6}
                                    max={84}
                                    step={6}
                                    value={loanTerm}
                                    onChange={(val) => setLoanTerm(val)}
                                    marks={{
                                        6: "6",
                                        12: "12",
                                        24: "24",
                                        36: "36",
                                        48: "48",
                                        60: "60",
                                        72: "72",
                                        84: "84",
                                    }}
                                    trackStyle={{ backgroundColor: "#", height: 6 }}
                                    handleStyle={{
                                        borderColor: "#",
                                        backgroundColor: "#",
                                        width: 18,
                                        height: 18,
                                    }}
                                    railStyle={{ height: 6 }}
                                    className="mb-2"
                                />
                                <p className="text-right font-semibold text-base sm:text-lg">
                                    {loanTerm} мес.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 lg:gap-16 text-sm">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-8 lg:gap-16">
                                <button className="text-base sm:text-lg bg-[#ADADB0] text-white py-1 px-2 font-black rounded-4xl w-16 sm:w-[78px]">
                                    0
                                </button>

                                <button className="py-1 px-2 text-base sm:text-lg bg-[#ADADB0] text-white font-black rounded-4xl w-16 sm:w-[78px]">
                                    0
                                </button>
                            </div>

                            <hr className="mt-3 sm:mt-5 mb-2 sm:mb-2.5 text-[#E1E1E1] border-[4px] rounded-2xl" />

                            <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-8 lg:gap-16">
                                <p className="text-[#ADADB0] text-xs sm:text-sm text-center sm:text-left">
                                    Первоначальный <br /> взнос
                                </p>

                                <p className="text-[#ADADB0] text-xs sm:text-sm text-center sm:text-left">
                                    Остаток <br /> по кредиту
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 lg:gap-8">
                            <p className="text-black font-normal text-xs sm:text-sm text-center sm:text-left">
                                Первоначальный <br /> взнос, руб
                            </p>
                            <Input placeholder="0" className="w-full sm:w-auto h-12 sm:h-16" size="large" />
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-4 sm:p-6 rounded-xl lg:mt-0 mt-6 lg:h-auto h-auto">
                    <h1 className="mb-3 font-bold text-xl sm:text-2xl lg:text-3xl text-center lg:text-left">
                        Получить выгоду <br />
                        <span className="text-red-500 text-xl sm:text-2xl lg:text-3xl font-bold">300 000 ₽</span>
                    </h1>

                    <Form layout="vertical">
                        <Form.Item name="name" className="mb-3 sm:mb-4">
                            <Input placeholder="Ваше имя" className="h-12 sm:h-16" size="large" />
                        </Form.Item>
                        <Form.Item name="phone" className="mb-4 sm:mb-6">
                            <Input placeholder="Ваш телефон" className="h-12 sm:h-16" size="large" />
                        </Form.Item>

                        <Form.Item className="mb-4">
                            <button className="w-full bg-red-500 py-3 sm:py-4 lg:py-5 px-4 sm:px-6 lg:px-8 rounded-md font-bold text-white text-sm sm:text-base">
                                Получить предложение
                            </button>
                        </Form.Item>
                    </Form>

                    <p className="text-xs text-center text-gray-500 leading-relaxed">
                        Нажимая кнопку "Получить скидку", Вы даете согласие на обработку
                        своих <a href="#" className="underline">персональных данных</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CarForm;