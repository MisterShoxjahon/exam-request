import kia from '../../../assets/icons/kia.svg'
import hyundai from '../../../assets/icons/hyundai.svg'
import skora from '../../../assets/icons/sloda.svg'
import wolkswagen from '../../../assets/icons/volksvagn.svg'
import tayota from '../../../assets/icons/toyota.svg'
import briliant from '../../../assets/icons/briliance.svg'
import chngan from '../../../assets/icons/changan.svg'
import chery from '../../../assets/icons/chery.svg'
import cherryexeed from '../../../assets/icons/cheeryexiid.svg'
import chevrolet from '../../../assets/icons/chevrolet.svg'
import citroen from '../../../assets/icons/citroen.svg'
import datsun from '../../../assets/icons/datsun.svg'
import dongfeng from '../../../assets/icons/dongfeng.svg'
import hower from '../../../assets/icons/hower.svg'
import faw from '../../../assets/icons/faw.svg'
import ford from '../../../assets/icons/ford.svg'
import foton from '../../../assets/icons/foton.svg'
import gac from '../../../assets/icons/gac.svg'
import geely from '../../../assets/icons/geely.svg'
import greatwall from '../../../assets/icons/greatwall.svg'
import haima from '../../../assets/icons/haima.svg'
import haval from '../../../assets/icons/havai.svg'
import honda from '../../../assets/icons/honda.svg'
import jac from '../../../assets/icons/jac.svg'
import lada from '../../../assets/icons/lada.svg'
import lifan from '../../../assets/icons/lifan.svg'
import mazda from '../../../assets/icons/mazda.svg'
import mitsubishi from '../../../assets/icons/mitsubishi.svg'
import nissan from '../../../assets/icons/nissan.svg'
import opel from '../../../assets/icons/opel.svg'
import peugeot from '../../../assets/icons/peugeot.svg'
import ravon from '../../../assets/icons/ravon.svg'
import renault from '../../../assets/icons/renault.svg'
import sangyong from '../../../assets/icons/ssangyong.svg'
import suzuki from '../../../assets/icons/suzuki.svg'
import uaz from '../../../assets/icons/uaz.svg'
import zotye from '../../../assets/icons/zotye.svg'



const Headercall = () => {
  const cars = [
    {
      img: kia,
      title: 'Kia'
    },
    {
      img: briliant,
      title: 'Brilliance'
    },
    {
      img: citroen,
      title: 'Citroen'
    },
    {
      img: ford,
      title: 'Ford'
    },
    {
      img: haima,
      title: 'Haima'
    },
    {
      img: lifan,
      title: 'Lifan'
    },
    {
      img: peugeot,
      title: 'Peugeot'
    },
    {
      img: uaz,
      title: 'UAZ'
    },
    {
      img: hyundai,
      title: 'Hyundai'
    },
    {
      img: chngan,
      title: 'Changan'
    },
    {
      img: datsun,
      title: 'Datsun'
    },
    {
      img: foton,
      title: 'Foton'
    },
    {
      img: haval,
      title: 'Haval'
    },
    {
      img: mazda,
      title: 'Mazda'
    },
    {
      img: ravon,
      title: 'Ravon'
    },
    {
      img: zotye,
      title: 'Zotye'
    },
    {
      img: skora,
      title: 'Skoda'
    },
    {
      img: chery,
      title: 'Chery'
    },
    {
      img: dongfeng,
      title: 'Dongfeng'
    },
    {
      img: gac,
      title: 'GAC'
    },
    {
      img: honda,
      title: 'Honda'
    },
    {
      img: mitsubishi,
      title: 'Mitsubishi'
    },
    {
      img: renault,
      title: 'Renault'
    },
    {
      img: wolkswagen,
      title: 'Volkswagen'
    },
    {
      img: cherryexeed,
      title: 'CheryExeed'
    },
    {
      img: hower,
      title: 'DW Hower'
    },
    {
      img: geely,
      title: 'Geely'
    },
    {
      img: jac,
      title: 'JAC'
    },
    {
      img: nissan,
      title: 'Nissan'
    },
    {
      img: sangyong, 
      title: 'SsangYong'
    },
    {
      img: tayota,
      title: 'Toyota'
    },
    {
      img: chevrolet,
      title: 'Chevrolet'
    },
    {
      img: faw,
      title: 'FAW'
    },
    {
      img: greatwall,
      title: 'Great Wall'
    },
    {
      img: lada,
      title: 'Lada'
    },
    {
      img: opel,
      title: 'Opel'
    },
    {
      img: suzuki,
      title: 'Suzuki'
    }
  ]
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 lg:space-x-13'>
      {cars.map((item, index) => {
        return (
          <div data-aos="fade-up" key={index} className='flex items-center space-x-2 md:space-x-3'>
            <img src={item.img} alt={item.title} className="w-6 h-6 md:w-8 md:h-8 lg:w-auto lg:h-auto" />
            <h4 className='font-normal text-[12px] md:text-[13px] lg:text-[14px] text-black'>{item.title}</h4>
          </div>
        )
      })}
    </div>
  )
}

export default Headercall
